import { cn } from '@/lib/cn';

interface ContainerProps
  extends React.HTMLAttributes<HTMLDivElement> {}

export function Container({
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        'container-app',
        className
      )}
      {...props}
    />
  );
}