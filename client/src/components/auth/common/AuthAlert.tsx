import type { ReactNode } from 'react';
import { CircleAlert, CircleCheck, Info, TriangleAlert, type LucideIcon } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { cn } from '@/lib/utils';

export type AuthAlertTone = 'error' | 'success' | 'warning' | 'info';

const ICONS: Record<AuthAlertTone, LucideIcon> = {
  error: CircleAlert,
  success: CircleCheck,
  warning: TriangleAlert,
  info: Info,
};

const TONE_CLASSES: Record<AuthAlertTone, string> = {
  error: 'border-destructive/40 bg-destructive/5 text-destructive [&>svg]:text-destructive',
  success:
    'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 [&>svg]:text-emerald-600 dark:[&>svg]:text-emerald-400',
  warning:
    'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300 [&>svg]:text-amber-600 dark:[&>svg]:text-amber-400',
  info: 'border-sky-500/30 bg-sky-500/10 text-sky-800 dark:text-sky-300 [&>svg]:text-sky-600 dark:[&>svg]:text-sky-400',
};

interface AuthAlertProps {
  tone?: AuthAlertTone;
  title?: string;
  children: ReactNode;
  /** Optional call to action shown under the message, e.g. a link button. */
  action?: ReactNode;
  className?: string;
}

export function AuthAlert({ tone = 'info', title, children, action, className }: AuthAlertProps) {
  const Icon = ICONS[tone];

  return (
    <Alert
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn(TONE_CLASSES[tone], className)}
    >
      <Icon className="size-4" />
      {title && <AlertTitle className="font-medium">{title}</AlertTitle>}
      <AlertDescription className="text-current opacity-90">
        <p>{children}</p>
        {action && <div className="mt-3">{action}</div>}
      </AlertDescription>
    </Alert>
  );
}
