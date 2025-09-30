'use client';
import MainLayout from '@/components/main-layout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Users,
  Stethoscope,
  Calendar,
  Activity,
  Filter,
  Plus,
  ArrowUp,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import Link from 'next/link';

export default function AdminDashboardPage() {
  const stats = [
    {
      title: 'Total Patients',
      value: '3',
      change: '+12% this month',
      icon: <Users className="h-6 w-6 text-blue-500" />,
      color: 'text-blue-500',
    },
    {
      title: 'Active Doctors',
      value: '2',
      change: '+5% this week',
      icon: <Stethoscope className="h-6 w-6 text-green-500" />,
      color: 'text-green-500',
    },
    {
      title: 'Total Appointments',
      value: '3',
      change: '+18% today',
      icon: <Calendar className="h-6 w-6 text-purple-500" />,
      color: 'text-purple-500',
    },
    {
      title: 'Completed Today',
      value: '0',
      change: '',
      icon: <Activity className="h-6 w-6 text-orange-500" />,
      color: 'text-orange-500',
    },
  ];

  const appointments = [
    {
      id: 'P001',
      name: 'Patient #P001',
      description: 'Diabetes follow-up checkup',
      date: '2025-01-26',
      time: '10:30',
      type: 'Video Call',
    },
    {
      id: 'P002',
      name: 'Patient #P002',
      description: 'Anemia treatment consultation',
      date: '2025-01-26',
      time: '14:00',
      type: 'In Person',
    },
    {
      id: 'P003',
      name: 'Patient #P003',
      description: 'Joint pain assessment',
      date: '2025-01-27',
      time: '11:00',
      type: 'Video Call',
    },
  ];

  const quickActions = [
    { label: 'View All Patients', icon: <Users className="mr-2" />, href: '#' },
    {
      label: 'Manage Doctors',
      icon: <Stethoscope className="mr-2" />,
      href: '#',
    },
    {
      label: 'Schedule Appointment',
      icon: <Calendar className="mr-2" />,
      href: '#',
    },
    {
      label: 'System Analytics',
      icon: <Activity className="mr-2" />,
      href: '#',
    },
  ];

  return (
    <MainLayout>
      <div className="flex-1 space-y-8 p-4 md:p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between space-y-4 md:space-y-0 md:space-x-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Admin Dashboard
            </h1>
            <p className="text-muted-foreground">
              Monitor and manage the HEALTHAXIS platform
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" /> Filter
            </Button>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Add New
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <div
                  className={`flex items-center justify-center rounded-full bg-opacity-20 p-2 bg-${stat.color.replace('text-', '')}-100`}
                >
                  {stat.icon}
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                {stat.change && (
                  <p className="text-xs text-muted-foreground flex items-center">
                    <ArrowUp className="h-3 w-3 mr-1 text-green-500" />
                    <span className="text-green-500 mr-1">{stat.change.split(' ')[0]}</span>
                    {stat.change.substring(stat.change.indexOf(' ')+1)}
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Appointments</CardTitle>
              <Button variant="link" asChild>
                <Link href="#">View All</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {appointments.map((appt) => (
                  <div
                    key={appt.id}
                    className="flex items-start md:items-center justify-between flex-col md:flex-row gap-4"
                  >
                    <div className="flex items-center">
                      <Avatar className="h-9 w-9 mr-4">
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {appt.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{appt.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {appt.description}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {appt.date} &middot; {appt.time} &middot; {appt.type}
                        </p>
                      </div>
                    </div>
                    <Badge variant="outline" className="border-blue-500 text-blue-500">
                      scheduled
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {quickActions.map((action) => (
                <Button
                  key={action.label}
                  variant="outline"
                  className="w-full justify-start p-6 text-base"
                  asChild
                >
                  <Link href={action.href}>
                    {action.icon}
                    {action.label}
                  </Link>
                </Button>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
