import { cn } from '@/lib/cn';

interface SectionProps
  extends React.HTMLAttributes<HTMLElement> {}

export function Section({
  className,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        'py-32',
        className
      )}
      {...props}
    />
  );
}