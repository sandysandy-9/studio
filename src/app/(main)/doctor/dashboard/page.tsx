'use client'
import Link from 'next/link';
import MainLayout from '@/components/main-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FilePlus2 } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

export default function DoctorDashboardPage() {
  const { t } = useTranslation();
  
  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Doctor Dashboard</h2>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>{t('prescription.title')}</CardTitle>
            <CardDescription>{t('prescription.subtitle')}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/doctor/prescription">
                <FilePlus2 className="mr-2 h-4 w-4" />
                Create New Prescription
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
