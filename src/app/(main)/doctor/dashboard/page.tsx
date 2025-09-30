'use client'
import Link from 'next/link';
import MainLayout from '@/components/main-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FilePlus2, Upload } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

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

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const content = e.target?.result;
          if (typeof content === 'string') {
            const newPatients = JSON.parse(content);
            if (Array.isArray(newPatients)) {
              // Assuming the JSON has `id`, `name`, and `email` fields.
              setPatients(newPatients);
              toast({
                title: 'Success',
                description: `${newPatients.length} patients imported successfully.`,
              });
            } else {
              throw new Error('JSON data is not an array.');
            }
          }
        } catch (error) {
          console.error("Failed to parse JSON file:", error);
          toast({
            variant: 'destructive',
            title: 'Import Failed',
            description: 'Please upload a valid JSON file with an array of patients.',
          });
        }
      };
      reader.readAsText(file);
    }
  };
  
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
                  Upload a JSON file with an array of patient objects.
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
