import { cn } from '@/lib/utils';
import { LoaderIllustration } from './StatusIllustrations';

interface PageLoaderProps {
  /** Covers the whole screen. Leave off to fill only the content area (inside MainLayout). */
  fullScreen?: boolean;
  label?: string;
  className?: string;
}

export function PageLoader({ fullScreen = false, label = 'Loading…', className }: PageLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex flex-col items-center justify-center gap-6 text-center',
        fullScreen ? 'min-h-svh bg-background' : 'min-h-[60vh]',
        className
      )}
    >
      <LoaderIllustration />
      <div className="space-y-1">
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-muted-foreground">This only takes a moment.</p>
      </div>
    </div>
  );
}
