import { Sidebar } from '@/components/admin/sidebar';
import { AuthProvider } from '@/providers/AuthProvider';
import React, { ReactNode } from 'react';

const AuthLayout = ({ children }: { children: ReactNode }) => {
  return (
    <AuthProvider>
      <div className="bg-background flex">
        <Sidebar />
        <main className="flex-1">
          <div className="p-3">{children}</div>
        </main>
      </div>
    </AuthProvider>
  );
};

export default AuthLayout;
