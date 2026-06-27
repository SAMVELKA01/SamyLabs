import { ReactNode } from 'react';
import { Container } from '@/components/ui';

interface PageWrapperProps {
  children: ReactNode;
}

export function PageWrapper({ children }: PageWrapperProps) {
  return (
    <main className="relative">
      <Container>{children}</Container>
    </main>
  );
}