import { FlaskConical } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { APP_NAME } from '@/constants/auth.constants';

interface BrandLogoProps {
  className?: string;
  /** Use on the dark brand panel. */
  inverted?: boolean;
}

export function BrandLogo({ className, inverted = false }: BrandLogoProps) {
  return (
    <Link
      to="/"
      className={cn(
        'inline-flex items-center gap-2.5 rounded-md font-semibold tracking-tight outline-none focus-visible:ring-2 focus-visible:ring-ring',
        inverted ? 'text-white' : 'text-foreground',
        className
      )}
    >
      <span
        className={cn(
          'flex size-9 items-center justify-center rounded-lg',
          inverted ? 'bg-teal-400/15 text-teal-300' : 'bg-primary text-primary-foreground'
        )}
      >
        <FlaskConical className="size-5" />
      </span>
      <span className="text-lg">{APP_NAME}</span>
    </Link>
  );
}
