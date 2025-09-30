'use client';

import MainLayout from '@/components/main-layout';
import PrescriptionTool from '@/components/doctor/prescription-tool';
import { useAuth } from '@/hooks/use-auth';
import { Loader2 } from 'lucide-react';

export default function PrescriptionPage() {
  const { user, loading } = useAuth('/doctor/login');

  if (loading || !user) {
    return (
      <MainLayout>
        <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center">
          <Loader2 className="h-16 w-16 animate-spin text-primary" />
        </div>
      </MainLayout>
    );
  }
  
  return (
    <MainLayout>
      <PrescriptionTool />
    </MainLayout>
  );
}
