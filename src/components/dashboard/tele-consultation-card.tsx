'use client';
import { Video } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/use-translation';

export default function TeleConsultationCard() {
  const { t } = useTranslation();

  return (
    <Card className="bg-card/60 backdrop-blur-lg">
      <CardHeader>
        <CardTitle className="font-headline">{t('dashboard.tele_consult_title')}</CardTitle>
        <CardDescription>{t('dashboard.tele_consult_subtitle')}</CardDescription>
      </CardHeader>
      <CardContent>
        <Button
          className="w-full"
          size="lg"
          onClick={() => window.open('https://meet.google.com/', '_blank')}
        >
          <Video className="mr-2 h-5 w-5" />
          {t('dashboard.tele_consult_button')}
        </Button>
      </CardContent>
    </Card>
  );
}
