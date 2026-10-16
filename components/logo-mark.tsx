import { cn } from '@/utils';

interface LogoMarkProps {
  className?: string;
}

export default function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn('size-8', className)}>
      <rect width="32" height="32" rx="8" className="fill-brand" />
      <g fill="none" strokeLinecap="round" className="stroke-on-brand">
        <path d="M8.93 24.07A10 10 0 1 1 23.07 24.07" strokeWidth="2.6" strokeOpacity="0.3" />
        <path d="M8.93 24.07A10 10 0 1 1 25.97 17.78" strokeWidth="2.6" />
        <path d="M11.33 16.83A6.6 6.6 0 0 1 20.67 16.83" strokeWidth="2.2" />
        <path d="M13.45 18.95A3.6 3.6 0 0 1 18.55 18.95" strokeWidth="2.2" />
      </g>
      <circle cx="16" cy="21.5" r="1.6" className="fill-on-brand" />
    </svg>
  );
}
