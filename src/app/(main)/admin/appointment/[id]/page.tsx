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
import { ArrowLeft, Calendar, Clock, Stethoscope, User, Video, Loader2, AlertTriangle } from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import { useEffect, useState } from 'react';
import { doc, getDoc, deleteDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebase';
import type { Patient } from '@/lib/data/patients';
import type { Doctor } from '@/lib/data/doctors';

type Appointment = {
    id: string;
    patientName: string;
    doctorName: string;
    date: string;
    time: string;
    type: string;
    status: string;
    notes?: string;
};

export default function AppointmentDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params;
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth('/admin/login');

  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user || !id) return;

    const fetchAppointmentDetails = async () => {
      try {
        const appointmentId = Array.isArray(id) ? id[0] : id;
        const appointmentRef = doc(db, 'appointments', appointmentId);
        const appointmentSnap = await getDoc(appointmentRef);

        if (!appointmentSnap.exists()) {
          setError('Appointment not found.');
          setIsLoading(false);
          return;
        }

        const appointmentData = appointmentSnap.data();

        const patientRef = doc(db, 'patients', appointmentData.patientId);
        const doctorRef = doc(db, 'doctors', appointmentData.doctorId);

        const [patientSnap, doctorSnap] = await Promise.all([
          getDoc(patientRef),
          getDoc(doctorRef),
        ]);

        const patientData = patientSnap.exists() ? patientSnap.data() as Patient : { name: 'Unknown Patient' };
        const doctorData = doctorSnap.exists() ? doctorSnap.data() as Doctor : { fullName: 'Unknown Doctor' };

        setAppointment({
          id: appointmentSnap.id,
          patientName: patientData.name,
          doctorName: doctorData.fullName,
          date: appointmentData.date,
          time: appointmentData.time,
          type: appointmentData.type,
          status: appointmentData.status,
          notes: appointmentData.notes,
        });

      } catch (err) {
        console.error('Error fetching appointment details:', err);
        setError('Failed to load appointment details.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchAppointmentDetails();
  }, [user, id]);
  
  const handleCancelAppointment = async () => {
    if (!id) return;
    const appointmentId = Array.isArray(id) ? id[0] : id;
    try {
        await deleteDoc(doc(db, 'appointments', appointmentId));
        toast({
          title: 'Appointment Cancelled',
          description: `Appointment ID: ${appointmentId} has been cancelled.`,
        });
        router.push('/admin/dashboard');
    } catch (error) {
        console.error('Error cancelling appointment: ', error);
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Could not cancel the appointment.'
        })
    }
  };
  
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
  
  if (!appointment) {
      return null; // Should be covered by error state, but good practice
  }

  return (
    <MainLayout>
      <div className="flex items-center mb-6">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h2 className="text-2xl font-bold ml-4">Appointment Details</h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Appointment with {appointment.doctorName}</CardTitle>
          <CardDescription>Details for appointment ID: {appointment.id}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Patient</p>
                  <p className="font-medium">{appointment.patientName}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Stethoscope className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Doctor</p>
                  <p className="font-medium">{appointment.doctorName}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Video className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Type</p>
                  <p className="font-medium">{appointment.type}</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-medium">{appointment.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Time</p>
                  <p className="font-medium">{appointment.time}</p>
                </div>
              </div>
               <div className="flex items-center gap-3">
                <p className="text-sm text-muted-foreground">Status</p>
                <Badge
                    variant={
                      appointment.status === 'Completed'
                        ? 'default'
                        : appointment.status === 'Scheduled'
                        ? 'secondary'
                        : 'outline'
                    }
                    className={
                      appointment.status === 'Completed'
                        ? 'bg-green-100 text-green-800'
                        : appointment.status === 'Scheduled'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-gray-100 text-gray-800'
                    }
                >
                  {appointment.status}
                </Badge>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-2">Consultation Notes</h3>
            <div className="p-4 bg-muted/50 rounded-md border text-sm text-muted-foreground min-h-[60px]">
              <p>{appointment.notes || 'No notes for this appointment.'}</p>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => router.push(`/admin/appointment/${id}/edit`)}>Edit Appointment</Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">Cancel Appointment</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently cancel this appointment.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Keep Appointment</AlertDialogCancel>
                  <AlertDialogAction onClick={handleCancelAppointment}>
                    Yes, Cancel It
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardContent>
      </Card>
    </MainLayout>
  );
}
