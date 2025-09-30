'use client'
import Link from 'next/link';
import MainLayout from '@/components/main-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FilePlus2, Upload, Loader2 } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/use-auth';

interface Patient {
  id: string;
  name: string;
  email: string;
  lastVisit: string;
}

const initialPatients: Patient[] = [
    { id: 'P001', name: 'John Doe', email: 'john.doe@example.com', lastVisit: '2024-07-15' },
    { id: 'P002', name: 'Jane Smith', email: 'jane.smith@example.com', lastVisit: '2024-07-10' },
];

export default function DoctorDashboardPage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const { user, loading } = useAuth('/doctor/login');


  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const content = e.target?.result;
          if (typeof content !== 'string') {
            throw new Error('Failed to read file content.');
          }
          const newPatients = JSON.parse(content);
          if (!Array.isArray(newPatients)) {
            throw new Error('Invalid JSON format: The root element must be an array.');
          }
          
          const formattedPatients = newPatients.map(p => {
            if (!p.id || !p.name || !p.email || !p.lastVisit) {
              throw new Error('Invalid patient object: Each patient must have id, name, email, and lastVisit.');
            }
            return {
              id: p.id,
              name: p.name,
              email: p.email,
              lastVisit: p.lastVisit,
            };
          });

          setPatients(formattedPatients);
          toast({
            title: 'Success',
            description: `${formattedPatients.length} patients imported successfully.`,
          });
        } catch (error: any) {
          console.error("Failed to parse JSON file:", error);
          toast({
            variant: 'destructive',
            title: 'Import Failed',
            description: error.message || 'Please upload a valid JSON file with an array of patients.',
          });
        }
      };
       reader.onerror = () => {
         toast({
            variant: 'destructive',
            title: 'Import Failed',
            description: 'Could not read the selected file.',
          });
      };
      reader.readAsText(file);
    }
  };

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }
  
  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Doctor Dashboard</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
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
          <Card>
            <CardHeader>
              <CardTitle>Import Patients</CardTitle>
              <CardDescription>
                Upload a JSON file to add patients in bulk.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                <Input
                  id="bulk-patient-upload"
                  type="file"
                  accept=".json"
                  onChange={handleFileUpload}
                />
                 <p className="text-xs text-muted-foreground">
                  JSON must have id, name, email, and lastVisit.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Your Patients</CardTitle>
            <CardDescription>A list of your active patients.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Last Visit</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {patients.map((patient) => (
                  <TableRow key={patient.id}>
                    <TableCell className="font-medium">{patient.name}</TableCell>
                    <TableCell>{patient.email}</TableCell>
                    <TableCell>{patient.lastVisit}</TableCell>
                    <TableCell className="text-right">
                       <Button variant="ghost" size="sm" asChild>
                          <Link href={`/doctor/patient/${patient.id}`}>View Details</Link>
                        </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
