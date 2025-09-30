'use client';
import Link from 'next/link';
import {
  Activity,
  ArrowUp,
  BarChart3,
  CalendarCheck,
  CalendarClock,
  ChevronDown,
  DollarSign,
  Filter,
  LayoutDashboard,
  Plus,
  Settings,
  Stethoscope,
  Upload,
  Users,
  Loader2,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useState, useEffect, useCallback } from 'react';
import { collection, onSnapshot, doc, setDoc, query, orderBy, limit, getDocs, where } from 'firebase/firestore';
import { formatDistanceToNow } from 'date-fns';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import MainLayout from '@/components/main-layout';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import type { Doctor } from '@/lib/data/doctors';
import { db } from '@/lib/firebase/firebase';
import type { Patient } from '@/lib/data/patients';

type Appointment = {
  id: string;
  patient: Patient;
  doctor: Doctor;
  createdAt: { seconds: number, nanoseconds: number } | Date;
  [key: string]: any;
};

type RecentActivity = {
  type: 'appointment' | 'patient';
  data: Appointment | Patient;
  timestamp: Date;
}

export default function AdminDashboardPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [recentActivity, setRecentActivity] = useState<RecentActivity | null>(null);
  const [appointmentsTodayCount, setAppointmentsTodayCount] = useState(0);
  const [isDataLoading, setIsDataLoading] = useState(true);
  const { toast } = useToast();
  const { user, loading: authLoading } = useAuth('/admin/login');

  const fetchData = useCallback(async (doctorsData: Doctor[], patientsData: Patient[]) => {
      try {
        const today = new Date().toISOString().split('T')[0];
        const appointmentsTodayQuery = query(collection(db, 'appointments'), where('date', '==', today));
        const appointmentsTodaySnapshot = await getDocs(appointmentsTodayQuery);
        setAppointmentsTodayCount(appointmentsTodaySnapshot.size);

        const appointmentsQuery = query(collection(db, 'appointments'), orderBy('createdAt', 'desc'), limit(5));
        const appointmentsSnapshot = await getDocs(appointmentsQuery);

        const appointmentsData = appointmentsSnapshot.docs.map(doc => {
            const data = doc.data();
            const patient = patientsData.find(p => p.id === data.patientId) || { id: 'unknown', name: 'Unknown Patient', uid: '', email: ''};
            const doctor = doctorsData.find(d => d.id === data.doctorId) || { id: 'unknown', fullName: 'Unknown Doctor', uid: '', email: '', specialization: '', license: '', phone: ''};
            return { 
                id: doc.id,
                ...data,
                patient,
                doctor
            } as Appointment;
        });
        setAppointments(appointmentsData);
        
        if (appointmentsData.length > 0) {
            setRecentActivity({ type: 'appointment', data: appointmentsData[0], timestamp: (appointmentsData[0].createdAt as any).toDate() });
        }

      } catch (error) {
        console.error("Error fetching appointment data:", error);
        toast({ variant: "destructive", title: "Error", description: "Could not fetch appointment data." });
      }
  }, [toast]);

  useEffect(() => {
    if (!user) return;
    setIsDataLoading(true);

    const doctorsQuery = query(collection(db, 'doctors'));
    const patientsQuery = query(collection(db, 'patients'));

    const unsubDoctors = onSnapshot(doctorsQuery, (snapshot) => {
        const doctorsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Doctor));
        setDoctors(doctorsData);

        const unsubPatients = onSnapshot(patientsQuery, (snapshot) => {
            const patientsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Patient));
            setPatients(patientsData);
            fetchData(doctorsData, patientsData);
            setIsDataLoading(false);
        }, (error) => {
            console.error("Error fetching patients:", error);
            toast({ variant: "destructive", title: "Error", description: "Could not fetch patients data." });
            setIsDataLoading(false);
        });
        return unsubPatients;
    }, (error) => {
        console.error("Error fetching doctors:", error);
        toast({ variant: "destructive", title: "Error", description: "Could not fetch doctors data." });
        setIsDataLoading(false);
    });

    return () => {
      unsubDoctors();
    };
  }, [user, toast, fetchData]);


  const stats = [
    {
      title: 'Active Patients',
      value: `${patients.length}`,
      change: 'Total registered patients',
      icon: <Users className="h-5 w-5 text-muted-foreground" />,
    },
    {
      title: 'Active Doctors',
      value: `${doctors.length}`,
      change: 'Total registered doctors',
      icon: <Stethoscope className="h-5 w-5 text-muted-foreground" />,
    },
    {
      title: 'Appointments Today',
      value: `${appointmentsTodayCount}`,
      change: 'Total appointments scheduled for today',
      icon: <CalendarCheck className="h-5 w-5 text-muted-foreground" />,
    },
  ];

  const chartData = [
    { month: 'Jan', appointments: 186 },
    { month: 'Feb', appointments: 305 },
    { month: 'Mar', appointments: 237 },
    { month: 'Apr', appointments: 173 },
    { month: 'May', appointments: 209 },
    { month: 'Jun', appointments: 214 },
  ];

  const chartConfig: ChartConfig = {
    appointments: {
      label: 'Appointments',
      color: 'hsl(var(--primary))',
    },
  };
  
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

          const newDoctors: any[] = JSON.parse(content);
          
          if (!Array.isArray(newDoctors)) {
            throw new Error('Invalid JSON format: The root element must be an array.');
          }
          
          let importedCount = 0;
          await Promise.all(newDoctors.map(async (docData) => {
             if (!docData.uid || !docData.fullName || !docData.email) {
                console.warn('Skipping invalid doctor object: must have uid, fullName, and email.', docData);
                return;
            }
            const doctorRef = doc(db, 'doctors', docData.uid);
            await setDoc(doctorRef, {
              uid: docData.uid,
              fullName: docData.fullName,
              email: docData.email,
              specialization: docData.specialization || 'N/A',
              license: docData.license || 'N/A',
              phone: docData.phone || 'N/A',
            }, { merge: true });
            importedCount++;
          }));

          toast({
            title: 'Success',
            description: `${importedCount} doctors imported or updated successfully.`,
          });
        } catch (error: any) {
          console.error("Failed to parse or import JSON file:", error);
          toast({
            variant: 'destructive',
            title: 'Import Failed',
            description: error.message || 'Please upload a valid JSON file with an array of doctors.',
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
      <div className="flex min-h-screen w-full flex-col">
        <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
          <main className="flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">
                  Admin Dashboard
                </h1>
                <p className="text-muted-foreground">
                  Monitor and manage the ArogyaSync platform.
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline">
                  <Filter className="mr-2 h-4 w-4" /> Filter
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" /> Create{' '}
                      <ChevronDown className="ml-2 h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Create New</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/admin/add-doctor">
                        <Stethoscope className="mr-2 h-4 w-4" />
                        <span>Doctor</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/admin/add-patient">
                        <Users className="mr-2 h-4 w-4" />
                        <span>Patient</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/admin/add-appointment">
                        <CalendarClock className="mr-2 h-4 w-4" />
                        <span>Appointment</span>
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {stats.map((stat, index) => (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {stat.title}
                    </CardTitle>
                    {stat.icon}
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground">
                      {stat.change}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-5">
              <Card className="lg:col-span-3">
                <CardHeader>
                  <CardTitle>Appointments Overview</CardTitle>
                  <CardDescription>
                    A summary of appointments over the last 6 months.
                  </CardDescription>
                </CardHeader>
                <CardContent className="pl-2">
                  <ChartContainer
                    config={chartConfig}
                    className="h-[300px] w-full"
                  >
                    <BarChart accessibilityLayer data={chartData}>
                      <CartesianGrid vertical={false} />
                      <XAxis
                        dataKey="month"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                      />
                      <YAxis
                        tickLine={false}
                        axisLine={false}
                        tickMargin={10}
                        width={30}
                      />
                      <Tooltip
                        cursor={false}
                        content={<ChartTooltipContent hideIndicator />}
                      />
                      <Bar
                        dataKey="appointments"
                        fill="var(--color-appointments)"
                        radius={8}
                      />
                    </BarChart>
                  </ChartContainer>
                </CardContent>
              </Card>

              <div className="lg:col-span-2 space-y-8">
                 <Card>
                  <CardHeader>
                    <CardTitle>Import Doctors</CardTitle>
                    <CardDescription>
                      Upload a JSON file to add or update doctors in bulk.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-col gap-4">
                      <Input
                        id="bulk-doctor-upload"
                        type="file"
                        accept=".json"
                        onChange={handleFileUpload}
                      />
                       <p className="text-xs text-muted-foreground">
                        JSON objects must contain 'uid', 'fullName', and 'email'.
                      </p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>
                      The latest platform activities.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-6">
                    {recentActivity ? (
                         <div className="flex items-center gap-4">
                            <Avatar className="h-9 w-9">
                                <AvatarFallback>{recentActivity.type === 'appointment' ? 'A' : 'P'}</AvatarFallback>
                            </Avatar>
                            <div className="grid gap-1">
                                <p className="text-sm font-medium leading-none">
                                {recentActivity.type === 'appointment' ? 'Appointment Scheduled' : 'New Patient Registered'}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                {recentActivity.type === 'appointment' ? 
                                    `Patient ${(recentActivity.data as Appointment).patient.name} with Dr. ${(recentActivity.data as Appointment).doctor.fullName}` : 
                                    (recentActivity.data as Patient).email
                                }
                                </p>
                            </div>
                            <div className="ml-auto text-sm text-muted-foreground">
                                {formatDistanceToNow(recentActivity.timestamp, { addSuffix: true })}
                            </div>
                        </div>
                    ) : (
                        <p className="text-sm text-muted-foreground text-center">No recent activity.</p>
                    )}
                  </CardContent>
                </Card>
              </div>

            </div>

            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Recent Appointments</CardTitle>
                <CardDescription>
                  A list of the most recent appointments.
                </CardDescription>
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
                      <TableHead>Patient</TableHead>
                      <TableHead>Doctor</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {appointments.map((appt) => (
                      <TableRow key={appt.id}>
                        <TableCell>
                          <div className="font-medium">{appt.patient.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {appt.patient.email}
                          </div>
                        </TableCell>
                        <TableCell>{appt.doctor.fullName}</TableCell>
                        <TableCell>{appt.type}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              appt.status === 'Completed'
                                ? 'default'
                                : 'secondary'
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
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm" asChild>
                            <Link href={`/admin/appointment/${appt.id}`}>Details</Link>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                )}
              </CardContent>
            </Card>
          </main>
        </div>
      </div>
    </MainLayout>
  );
}
