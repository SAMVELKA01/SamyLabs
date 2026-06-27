import { ReactNode } from 'react';
import { Background } from '@/components/background';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <>
      <Background />
      <div className="relative min-h-screen">
        {children}
      </div>
    </>
  );
}