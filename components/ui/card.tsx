import { cn } from '@/lib/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-surface/70 backdrop-blur-xl',
        'shadow-md',
        className
      )}
      {...props}
    />
  );
}