'use client'
import Link from 'next/link';
import MainLayout from '@/components/main-layout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FilePlus2, Loader2 } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useAuth } from '@/hooks/use-auth';
import { collection, onSnapshot, doc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebase';
import type { Patient } from '@/lib/data/patients';

export default function DoctorDashboardPage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isDataLoading, setIsDataLoading] = useState(true);
  const { user, loading: authLoading } = useAuth('/doctor/login');


  useEffect(() => {
    if (!user) return;

    const patientsCollectionRef = collection(db, 'patients');
    const unsubscribe = onSnapshot(patientsCollectionRef, (snapshot) => {
      const patientsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Patient));
      setPatients(patientsData);
      setIsDataLoading(false);
    }, (error) => {
      console.error("Error fetching patients:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not fetch patients data."
      });
      setIsDataLoading(false);
    });

    return () => unsubscribe();
  }, [user, toast]);


  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const content = e.target?.result;
          if (typeof content !== 'string') {
            throw new Error('Failed to read file content.');
          }
          const newPatients: any[] = JSON.parse(content);
          if (!Array.isArray(newPatients)) {
            throw new Error('Invalid JSON format: The root element must be an array.');
          }
          
          let importedCount = 0;
          await Promise.all(newPatients.map(async (patientData) => {
             if (!patientData.id || !patientData.name || !patientData.email) {
                console.warn('Skipping invalid patient object: must have id, name, and email.', patientData);
                return;
            }
            const patientRef = doc(db, 'patients', patientData.id);
            await setDoc(patientRef, {
              id: patientData.id,
              name: patientData.name,
              email: patientData.email,
              lastVisit: patientData.lastVisit || new Date().toISOString().split('T')[0],
            }, { merge: true });
            importedCount++;
          }));

          toast({
            title: 'Success',
            description: `${importedCount} patients imported successfully.`,
          });
        } catch (error: any) {
          console.error("Failed to parse or import JSON file:", error);
          toast({
            variant: 'destructive',
            title: 'Import Failed',
            description: error.message || 'Please upload a valid JSON file.',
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

  if (authLoading || !user) {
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
                  JSON must have id, name, and email.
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
            {isDataLoading ? (
              <div className="flex justify-center items-center py-10">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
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
                    <TableCell>{(patient as any).lastVisit}</TableCell>
                    <TableCell className="text-right">
                       <Button variant="ghost" size="sm" asChild>
                          <Link href={`/doctor/patient/${patient.id}`}>View Details</Link>
                        </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
