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
import { Edit, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { doctors } from '@/lib/data/doctors';
import { patients } from '@/lib/data/patients';
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/use-auth';

export default function EditAppointmentPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params;
  const { toast } = useToast();
  const { user, loading } = useAuth('/admin/login');


  // In a real app, you would fetch appointment data. Here we'll simulate it.
  const [appointment, setAppointment] = useState({
    patientId: '',
    doctorId: '',
    date: '',
    time: '',
    type: '',
    notes: '',
  });

  useEffect(() => {
    // Simulate fetching data
    const patient = patients.find(p => p.id === id);
    if (patient) {
      setAppointment({
        patientId: patient.id,
        doctorId: doctors[0].id, // Sample data
        date: '2024-07-30',
        time: '10:00',
        type: 'Video Call',
        notes: 'Patient reported mild headache and fatigue. Prescribed rest and hydration. Follow-up in one week if symptoms persist.',
      });
    }
  }, [id]);

  const handleUpdateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Appointment Updated',
      description: 'The appointment has been successfully updated.',
    });
    router.push(`/admin/appointment/${id}`);
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | {name: string, value: string}) => {
    const name = 'name' in e ? e.name : e.target.name;
    const value = 'value' in e ? e.value : e.target.value;
     setAppointment(prev => ({ ...prev, [name]: value }));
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
                  <Select name="patientId" value={appointment.patientId} onValueChange={(value) => handleChange({ name: 'patientId', value })}>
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
                   <Select name="doctorId" value={appointment.doctorId} onValueChange={(value) => handleChange({ name: 'doctorId', value })}>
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
                  <Input id="date" name="date" type="date" value={appointment.date} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Appointment Time</Label>
                  <Input id="time" name="time" type="time" value={appointment.time} onChange={handleChange} required />
                </div>
              </div>
               <div className="space-y-2">
                <Label htmlFor="type">Appointment Type</Label>
                <Select name="type" value={appointment.type} onValueChange={(value) => handleChange({ name: 'type', value })}>
                  <SelectTrigger id="type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Video Call">Video Call</SelectItem>
                    <SelectItem value="In Person">In Person</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" name="notes" placeholder="Any relevant notes for the appointment..." value={appointment.notes} onChange={handleChange} />
              </div>

              <div className="flex justify-end gap-4">
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => router.back()}
                >
                  Cancel
                </Button>
                <Button type="submit">Save Changes</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
