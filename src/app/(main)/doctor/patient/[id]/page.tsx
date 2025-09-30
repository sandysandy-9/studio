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
import { ArrowLeft, User, Calendar, FileText, Mail, Phone, Loader2 } from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { patients } from '@/lib/data/patients';
import { doctors } from '@/lib/data/doctors';
import { useAuth } from '@/hooks/use-auth';

export default function PatientDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params;
  const { user, loading } = useAuth('/doctor/login');

  // In a real app, you'd fetch all this data from your backend
  const patient = patients.find(p => p.id === id) || { name: 'Unknown Patient', email: 'N/A', id: 'N/A'};
  const appointments = [
    {
      id: 'APP001',
      doctor: doctors[0].fullName,
      date: '2024-08-15',
      time: '11:00 AM',
      type: 'Video Call',
      status: 'Upcoming',
    },
    {
      id: 'APP002',
      doctor: doctors[1].fullName,
      date: '2024-07-20',
      time: '02:30 PM',
      type: 'In Person',
      status: 'Completed',
    },
  ];

  const healthLogs = [
    {
      date: '2024-07-28',
      log: 'Feeling good, no major issues.',
      summary: 'Patient reports feeling well.',
    },
    {
      date: '2024-07-27',
      log: 'Headache and mild fatigue in the evening.',
      summary: 'Patient experienced a headache and fatigue.',
    },
  ];

  if (loading || !user) {
    return (
      <MainLayout>
        <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center">
          <Loader2 className="h-16 w-16 animate-spin text-primary" />
        </div>
      </MainLayout>
    );
  }

  if (!patient) {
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
                <span>+1 (555) 123-4567</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Calendar className="h-5 w-5 text-primary" /> Upcoming & Past Appointments</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {appointments.map(appt => (
                  <li key={appt.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-md">
                    <div>
                      <p className="font-medium">vs. {appt.doctor}</p>
                      <p className="text-sm text-muted-foreground">{appt.date} at {appt.time} - {appt.type}</p>
                    </div>
                    <Badge variant={appt.status === 'Upcoming' ? 'default' : 'secondary'} className={appt.status === 'Upcoming' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}>{appt.status}</Badge>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5 text-primary" /> Recent Health Logs</CardTitle>
            </CardHeader>
            <CardContent>
               <ul className="space-y-4">
                {healthLogs.map(log => (
                  <li key={log.date} className="p-3 bg-muted/50 rounded-md">
                      <p className="font-medium text-sm text-muted-foreground">{log.date}</p>
                      <p className="font-semibold mt-1">AI Summary: <span className="font-normal">{log.summary}</span></p>
                      <p className="text-sm text-muted-foreground mt-1">Full log: "{log.log}"</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
