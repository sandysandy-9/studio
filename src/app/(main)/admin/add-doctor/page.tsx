'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import MainLayout from '@/components/main-layout';
import { Loader2, Stethoscope } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import { auth, db } from '@/lib/firebase/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

export default function AddDoctorPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { user, loading } = useAuth('/admin/login');
  const [isLoading, setIsLoading] = useState(false);
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    specialization: '',
    license: '',
    phone: '',
    password: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormState({ ...formState, [e.target.id]: e.target.value });
  };

  const handleAddDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.password.length < 6) {
      toast({
        variant: 'destructive',
        title: 'Weak Password',
        description: 'Password should be at least 6 characters.',
      });
      return;
    }
    setIsLoading(true);
    try {
      // We can't create two users with the same email.
      // Firebase Auth handles this, but Firestore would need a separate admin user to create the auth entry.
      // For this prototype, we'll assume the admin is creating a unique user.
      const userCredential = await createUserWithEmailAndPassword(auth, formState.email, formState.password);
      const newDoctor = userCredential.user;

      await setDoc(doc(db, 'doctors', newDoctor.uid), {
        fullName: formState.fullName,
        email: formState.email,
        specialization: formState.specialization,
        license: formState.license,
        phone: formState.phone,
        uid: newDoctor.uid,
      });

      toast({
        title: 'Doctor Added',
        description: 'The new doctor has been successfully added to the system.',
      });
      router.push('/admin/dashboard');

    } catch (error: any) {
      console.error('Error adding doctor:', error);
      toast({
        variant: 'destructive',
        title: 'Error Adding Doctor',
        description: error.message || 'An unknown error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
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
              <Stethoscope className="h-8 w-8 text-primary" />
              <div>
                <CardTitle>Add a New Doctor</CardTitle>
                <CardDescription>
                  Fill out the form below to add a new doctor to the platform.
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddDoctor} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input id="fullName" placeholder="Dr. Jane Smith" value={formState.fullName} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="doctor@arogya.sync"
                    value={formState.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="specialization">Specialization</Label>
                <Input id="specialization" placeholder="Cardiology" value={formState.specialization} onChange={handleChange} required />
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="license">Medical License Number</Label>
                  <Input id="license" placeholder="12345-AB" value={formState.license} onChange={handleChange} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={formState.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Temporary Password</Label>
                <Input id="password" type="password" value={formState.password} onChange={handleChange} required />
              </div>

              <div className="flex justify-end gap-4">
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => router.back()}
                  disabled={isLoading}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isLoading}>
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Add Doctor
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
