"use client";
import { ReactNode, createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';

interface AuthContextProps {
  user: User | null;
  loading: boolean;
  role: 'admin' | 'user' | null;
}

const AuthContext = createContext<AuthContextProps>({ user: null, loading: true, role: null });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<'admin' | 'user' | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      console.log('Auth state changed:', { firebaseUser: firebaseUser?.email, uid: firebaseUser?.uid });
      setUser(firebaseUser);
      
      if (firebaseUser) {
        // ตรวจสอบว่าเป็น admin จาก environment variable
        const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;
        if (firebaseUser.email === adminEmail) {
          setRole('admin');
          console.log('User role set to: admin (email match)');
        } else {
          setRole('user');
          console.log('User role set to: user');
        }
      } else {
        setRole(null);
        console.log('User role set to: null');
      }
      
      // Set loading to false after everything is set
      console.log('Auth loading complete');
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, role }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
