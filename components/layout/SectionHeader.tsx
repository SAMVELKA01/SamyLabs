import { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface SectionHeaderProps {
  badge?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
}

export function SectionHeader({
  badge,
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <header className={cn('mb-16 max-w-3xl', className)}>
      {badge && (
        <div className="mb-4">
          {badge}
        </div>
      )}

      <h2 className="mb-6 text-5xl font-bold">
        {title}
      </h2>

      {description && (
        <p className="text-lg text-text-secondary">
          {description}
        </p>
      )}
    </header>
  );
}