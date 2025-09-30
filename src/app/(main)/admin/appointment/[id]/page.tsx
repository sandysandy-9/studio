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
import { ArrowLeft, Calendar, Clock, Stethoscope, User, Video, Loader2 } from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { doctors } from '@/lib/data/doctors';
import { patients } from '@/lib/data/patients';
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

export default function AppointmentDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params;
  const { toast } = useToast();
  const { user, loading } = useAuth('/admin/login');


  const patient = patients.find(p => p.id === id);
  const doctor = doctors[0]; // Example: Just taking the first doctor for demo

  // In a real app, you'd fetch this data based on the ID
  const appointment = {
    id: id,
    patientName: patient ? patient.name : `Patient #${id}`,
    doctorName: doctor.fullName,
    date: '2024-07-30',
    time: '10:00 AM',
    type: 'Video Call',
    status: 'Completed',
    notes: 'Patient reported mild headache and fatigue. Prescribed rest and hydration. Follow-up in one week if symptoms persist.'
  };
  
  const handleCancelAppointment = () => {
    toast({
      title: 'Appointment Cancelled',
      description: `Appointment ID: ${id} has been cancelled.`,
      variant: 'destructive',
    });
    router.push('/admin/dashboard');
  };
  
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
                  variant={appointment.status === 'Completed' ? 'default' : 'secondary'}
                   className={appointment.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}
                >
                  {appointment.status}
                </Badge>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium mb-2">Consultation Notes</h3>
            <div className="p-4 bg-muted/50 rounded-md border text-sm text-muted-foreground">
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
