'use client';
import { useState, useRef } from 'react';
import { Mic, StopCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { generatePrescription } from '@/ai/flows/ai-powered-prescription';
import { useTranslation } from '@/hooks/use-translation';

export default function PrescriptionTool() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [prescription, setPrescription] = useState('');
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const audioChunks = useRef<Blob[]>([]);

  const startRecording = async () => {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorder.current = new MediaRecorder(stream);
        mediaRecorder.current.ondataavailable = (event) => {
          audioChunks.current.push(event.data);
        };
        mediaRecorder.current.onstop = handleStop;
        audioChunks.current = [];
        mediaRecorder.current.start();
        setIsRecording(true);
        setPrescription('');
      } catch (err) {
        console.error('Error accessing microphone:', err);
        toast({
          variant: 'destructive',
          title: 'Microphone Error',
          description: 'Could not access the microphone. Please check permissions.',
        });
      }
    }
  };

  const stopRecording = () => {
    if (mediaRecorder.current) {
      mediaRecorder.current.stop();
      setIsRecording(false);
      setIsLoading(true);
    }
  };
  
  const handleStop = async () => {
    const audioBlob = new Blob(audioChunks.current, { type: 'audio/webm' });
    const reader = new FileReader();
    reader.readAsDataURL(audioBlob);
    reader.onloadend = async () => {
      const base64Audio = reader.result as string;
      try {
        const result = await generatePrescription({ audioDataUri: base64Audio });
        setPrescription(result.structuredPrescription);
      } catch (error) {
        console.error('Error generating prescription:', error);
        toast({
          variant: 'destructive',
          title: 'AI Error',
          description: 'Failed to generate prescription from audio.',
        });
      } finally {
        setIsLoading(false);
        // Stop the media stream tracks
        if (mediaRecorder.current) {
          mediaRecorder.current.stream.getTracks().forEach(track => track.stop());
        }
      }
    };
  };

  return (
    <Card className="max-w-4xl mx-auto bg-card/60 backdrop-blur-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">{t('prescription.title')}</CardTitle>
        <CardDescription>{t('prescription.subtitle')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-center">
          {!isRecording ? (
            <Button size="lg" onClick={startRecording} disabled={isLoading}>
              <Mic className="mr-2 h-5 w-5" />
              {t('prescription.record')}
            </Button>
          ) : (
            <Button size="lg" variant="destructive" onClick={stopRecording}>
              <StopCircle className="mr-2 h-5 w-5" />
              {t('prescription.stop')}
            </Button>
          )}
        </div>

        {(isLoading || prescription) && (
          <Card className="p-6">
            <CardTitle className="mb-4">{isLoading ? t('prescription.processing') : t('prescription.result_title')}</CardTitle>
            {isLoading && (
              <div className="flex justify-center items-center h-40">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
              </div>
            )}
            {prescription && (
              <div className="prose dark:prose-invert max-w-none whitespace-pre-wrap rounded-md bg-secondary/50 p-4 font-mono text-sm">
                {prescription}
              </div>
            )}
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
