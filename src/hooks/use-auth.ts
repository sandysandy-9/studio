'use client';

import { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '@/lib/firebase/firebase';
import { useRouter } from 'next/navigation';

interface AuthState {
  user: User | null;
  loading: boolean;
}

export const useAuth = (redirectPath?: string): AuthState => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
      if (!user && redirectPath) {
        router.push(redirectPath);
      }
    });

    return () => unsubscribe();
  }, [router, redirectPath]);

  return { user, loading };
};
