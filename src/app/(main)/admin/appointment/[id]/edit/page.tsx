'use client';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import MainLayout from '@/components/main-layout';
import { Edit, Loader2, AlertTriangle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { doc, getDoc, updateDoc, collection, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase/firebase';
import type { Doctor } from '@/lib/data/doctors';
import type { Patient } from '@/lib/data/patients';


export default function EditAppointmentPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params;
  const appointmentId = Array.isArray(id) ? id[0] : id;
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth('/admin/login');

  const [formState, setFormState] = useState({
    patientId: '',
    doctorId: '',
    date: '',
    time: '',
    type: '',
    notes: '',
  });
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user || !appointmentId) return;

    const fetchAppointment = async () => {
      try {
        const appointmentRef = doc(db, 'appointments', appointmentId);
        const appointmentSnap = await getDoc(appointmentRef);

        if (!appointmentSnap.exists()) {
          setError('Appointment not found.');
          return;
        }
        const data = appointmentSnap.data();
        setFormState({
          patientId: data.patientId,
          doctorId: data.doctorId,
          date: data.date,
          time: data.time,
          type: data.type,
          notes: data.notes || '',
        });
      } catch (err) {
        console.error('Error fetching appointment:', err);
        setError('Failed to load appointment details.');
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchAppointment();

    const doctorsUnsubscribe = onSnapshot(collection(db, 'doctors'), (snapshot) => {
      setDoctors(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Doctor)));
    });

    const patientsUnsubscribe = onSnapshot(collection(db, 'patients'), (snapshot) => {
      setPatients(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Patient)));
    });

    return () => {
        doctorsUnsubscribe();
        patientsUnsubscribe();
    }
  }, [user, appointmentId]);

  const handleUpdateAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
        const appointmentRef = doc(db, 'appointments', appointmentId);
        await updateDoc(appointmentRef, formState);

        toast({
            title: 'Appointment Updated',
            description: 'The appointment has been successfully updated.',
        });
        router.push(`/admin/appointment/${appointmentId}`);
    } catch(err) {
        console.error('Error updating appointment:', err);
        toast({
            variant: 'destructive',
            title: 'Update Failed',
            description: 'Could not save the changes. Please try again.'
        })
    } finally {
        setIsSubmitting(false);
    }
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
     setFormState(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormState(prev => ({...prev, [name]: value}));
  }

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

  return (
    <MainLayout>
      <div className="flex flex-1 items-start justify-center p-4 sm:px-6 sm:py-0 md:gap-8">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <div className="flex items-center gap-4">
              <Edit className="h-8 w-8 text-primary" />
              <div>
                <CardTitle>Edit Appointment</CardTitle>
                <CardDescription>
                  Update the details for appointment ID: {id}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleUpdateAppointment} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="patient">Patient</Label>
                  <Select name="patientId" value={formState.patientId} onValueChange={(value) => handleSelectChange('patientId', value)} disabled={isSubmitting}>
                    <SelectTrigger id="patient">
                      <SelectValue placeholder="Select a patient" />
                    </SelectTrigger>
                    <SelectContent>
                      {patients.map(patient => (
                        <SelectItem key={patient.id} value={patient.id}>{patient.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="doctor">Doctor</Label>
                   <Select name="doctorId" value={formState.doctorId} onValueChange={(value) => handleSelectChange('doctorId', value)} disabled={isSubmitting}>
                    <SelectTrigger id="doctor">
                      <SelectValue placeholder="Select a doctor" />
                    </SelectTrigger>
                    <SelectContent>
                      {doctors.map(doctor => (
                        <SelectItem key={doctor.id} value={doctor.id}>{doctor.fullName}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="date">Appointment Date</Label>
                  <Input id="date" name="date" type="date" value={formState.date} onChange={handleChange} required disabled={isSubmitting}/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Appointment Time</Label>
                  <Input id="time" name="time" type="time" value={formState.time} onChange={handleChange} required disabled={isSubmitting}/>
                </div>
              </div>
               <div className="space-y-2">
                <Label htmlFor="type">Appointment Type</Label>
                <Select name="type" value={formState.type} onValueChange={(value) => handleSelectChange('type', value)} disabled={isSubmitting}>
                  <SelectTrigger id="type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="video">Video Call</SelectItem>
                    <SelectItem value="in-person">In Person</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" name="notes" placeholder="Any relevant notes for the appointment..." value={formState.notes} onChange={handleChange} disabled={isSubmitting}/>
              </div>

              <div className="flex justify-end gap-4">
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => router.back()}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save Changes
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
