'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import instance from '@/axios/axios';
import Image from 'next/image';
import { Loader } from 'lucide-react';

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        setIsLoading(true);
        const response = await instance.post('/admin/verify-admin');

        if (response) {
          const data = await response.data;
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
        }

        setIsLoading(false);
      } catch (error) {
        console.error('Auth check failed:', error);
        setIsAuthenticated(false);
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  useEffect(() => {
    if (isAuthenticated === false) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  // Show loading state while checking auth
  if (isLoading) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center gap-3">
        <Image
          src={'/logo.png'}
          height={300}
          width={600}
          className="h-14 w-fit"
          alt="logo"
        />
        <div className="flex items-center gap-2">
          <Loader className="size-5 animate-spin" />
          <p className="font-semibold text-gray-800">Loading...</p>
        </div>
      </div>
    );
  }

  // Render children only if authenticated
  return isAuthenticated ? <>{children}</> : null;
};
