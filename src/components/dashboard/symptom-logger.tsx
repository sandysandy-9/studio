'use client';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { summarizeSymptoms } from '@/ai/flows/summarize-symptoms';
import { Loader2, Sparkles } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

const symptomsEmojis = [
  { emoji: '😊', label: 'Feeling good' },
  { emoji: '😐', label: 'Feeling okay' },
  { emoji: '😔', label: 'Feeling down' },
  { emoji: '🤕', label: 'Headache' },
  { emoji: '🤒', label: 'Fever' },
  { emoji: '🤢', label: 'Nausea' },
  { emoji: '🤧', label: 'Cough/Sneeze' },
  { emoji: '😴', label: 'Fatigue' },
];

export default function SymptomLogger() {
  const [loggedSymptoms, setLoggedSymptoms] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { t } = useTranslation();

  const handleEmojiClick = (label: string) => {
    setLoggedSymptoms((prev) => (prev ? `${prev}, ${label}` : label));
  };

  const handleSummarize = async () => {
    if (!loggedSymptoms.trim()) {
      toast({
        variant: 'destructive',
        title: 'No symptoms',
        description: 'Please log your symptoms before summarizing.',
      });
      return;
    }
    setIsLoading(true);
    setSummary('');
    try {
      const result = await summarizeSymptoms({ symptoms: loggedSymptoms });
      setSummary(result.summary);
    } catch (error) {
      console.error('Error summarizing symptoms:', error);
      toast({
        variant: 'destructive',
        title: 'AI Error',
        description: 'Failed to summarize symptoms.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="h-full bg-card/60 backdrop-blur-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">{t('dashboard.symptom_logger_title')}</CardTitle>
        <CardDescription>{t('dashboard.symptom_logger_subtitle')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {symptomsEmojis.map(({ emoji, label }) => (
            <Button
              key={label}
              variant="outline"
              className="flex-col h-20 w-20 p-2 text-2xl rounded-lg"
              onClick={() => handleEmojiClick(label)}
              aria-label={label}
            >
              <span>{emoji}</span>
              <span className="text-xs font-normal mt-1">{label}</span>
            </Button>
          ))}
        </div>
        <Textarea
          placeholder={t('dashboard.symptom_logger_placeholder')}
          value={loggedSymptoms}
          onChange={(e) => setLoggedSymptoms(e.target.value)}
          rows={3}
        />
        <Button onClick={handleSummarize} disabled={isLoading} className="w-full sm:w-auto">
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          {t('dashboard.symptom_logger_button')}
        </Button>
        {summary && (
          <Card className="bg-secondary/50">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="text-primary" /> {t('dashboard.symptom_summary_title')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground">{summary}</p>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
