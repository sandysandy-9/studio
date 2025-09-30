import MainLayout from '@/components/main-layout';
import PrescriptionTool from '@/components/doctor/prescription-tool';
import { useTranslation } from '@/hooks/use-translation';

export default function PrescriptionPage() {
  return (
    <MainLayout>
      <PrescriptionTool />
    </MainLayout>
  );
}
