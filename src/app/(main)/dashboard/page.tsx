'use client';
import MainLayout from '@/components/main-layout';
import SymptomLogger from '@/components/dashboard/symptom-logger';
import MedicineReminders from '@/components/dashboard/medicine-reminders';
import TeleConsultationCard from '@/components/dashboard/tele-consultation-card';
import { useTranslation } from '@/hooks/use-translation';
import { useAuth } from '@/hooks/use-auth';
import { Loader2 } from 'lucide-react';

export default function DashboardPage() {
  const { t } = useTranslation();
  const { user, loading } = useAuth('/login');

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-4">
        <h2 className="text-3xl font-bold tracking-tight font-headline">{t('dashboard.welcome')}</h2>
        <p className="text-muted-foreground">{t('dashboard.welcome_subtitle')}</p>
      </div>
      <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SymptomLogger />
        </div>
        <div className="space-y-8">
          <MedicineReminders />
          <TeleConsultationCard />
        </div>
      </div>
    </MainLayout>
  );
}
