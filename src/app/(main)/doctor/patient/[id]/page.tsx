'use client';
import MainLayout from '@/components/main-layout';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, User, Calendar, FileText, Mail, Phone, Loader2, AlertTriangle } from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/use-auth';
import { useEffect, useState } from 'react';
import { doc, getDoc, collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebase';
import type { Patient } from '@/lib/data/patients';

type Appointment = {
  id: string;
  doctorName: string;
  date: string;
  time: string;
  type: string;
  status: string;
};

export default function PatientDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params;
  const patientId = Array.isArray(id) ? id[0] : id;
  const { user, loading: authLoading } = useAuth('/doctor/login');

  const [patient, setPatient] = useState<Patient | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user || !patientId) return;

    const fetchPatientDetails = async () => {
      try {
        const patientRef = doc(db, 'patients', patientId);
        const patientSnap = await getDoc(patientRef);

        if (!patientSnap.exists()) {
          setError('Patient not found.');
          setIsLoading(false);
          return;
        }
        setPatient({ id: patientSnap.id, ...patientSnap.data() } as Patient);

        // Fetch appointments for this patient
        const appointmentsQuery = query(collection(db, 'appointments'), where('patientId', '==', patientId));
        const unsubscribe = onSnapshot(appointmentsQuery, async (snapshot) => {
          const appointmentsData = await Promise.all(snapshot.docs.map(async (appointmentDoc) => {
            const appointmentData = appointmentDoc.data();
            const doctorRef = doc(db, 'doctors', appointmentData.doctorId);
            const doctorSnap = await getDoc(doctorRef);
            const doctorName = doctorSnap.exists() ? doctorSnap.data().fullName : 'Unknown Doctor';

            return {
              id: appointmentDoc.id,
              doctorName: doctorName,
              date: appointmentData.date,
              time: appointmentData.time,
              type: appointmentData.type,
              status: appointmentData.status,
            } as Appointment;
          }));
          setAppointments(appointmentsData);
        });

        return unsubscribe;

      } catch (err) {
        console.error('Error fetching patient details:', err);
        setError('Failed to load patient details.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchPatientDetails();
  }, [user, patientId]);


  if (authLoading || isLoading) {
    return (
      <MainLayout>
        <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center">
          <Loader2 className="h-16 w-16 animate-spin text-primary" />
        </div>
      </MainLayout>
    );
  }

  if (error) {
     return (
      <MainLayout>
        <div className="flex flex-col min-h-[calc(100vh-10rem)] items-center justify-center text-center">
            <AlertTriangle className="h-16 w-16 text-destructive mb-4" />
            <h2 className="text-2xl font-bold mb-2">An Error Occurred</h2>
            <p className="text-muted-foreground mb-6">{error}</p>
            <Button onClick={() => router.back()}>Go Back</Button>
        </div>
      </MainLayout>
    );
  }

  if (!patient) {
    // This case should be covered by the error state, but it's good practice.
    return (
      <MainLayout>
        <div className="text-center">
          <p>Patient not found.</p>
          <Button onClick={() => router.back()} className="mt-4">
            Go Back
          </Button>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="flex items-center mb-6">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h2 className="text-2xl font-bold ml-4">Patient Details</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-8">
          <Card>
            <CardHeader className="items-center">
              <Avatar className="w-24 h-24 mb-4">
                <AvatarImage src={`https://i.pravatar.cc/150?u=${patient.id}`} />
                <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <CardTitle>{patient.name}</CardTitle>
              <CardDescription>Patient ID: {patient.id}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
               <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{patient.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{patient.phone || 'N/A'}</span>
              </div>
               <div className="flex items-center gap-3">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>Born on {patient.dob || 'N/A'}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Calendar className="h-5 w-5 text-primary" /> Appointment History</CardTitle>
            </CardHeader>
            <CardContent>
              {appointments.length > 0 ? (
                <ul className="space-y-4">
                  {appointments.map(appt => (
                    <li key={appt.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-md">
                      <div>
                        <p className="font-medium">vs. {appt.doctorName}</p>
                        <p className="text-sm text-muted-foreground">{appt.date} at {appt.time} - {appt.type}</p>
                      </div>
                      <Badge 
                        variant={
                          appt.status === 'Completed'
                            ? 'default'
                            : appt.status === 'Scheduled'
                            ? 'secondary'
                            : 'outline'
                        }
                        className={
                          appt.status === 'Completed'
                            ? 'bg-green-100 text-green-800'
                            : appt.status === 'Scheduled' 
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-gray-100 text-gray-800'
                        }
                      >
                        {appt.status}
                      </Badge>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">No appointments found for this patient.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
