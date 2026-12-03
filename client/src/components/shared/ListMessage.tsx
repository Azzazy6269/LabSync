import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ListMessageProps {
  icon: LucideIcon;
  tone?: 'muted' | 'danger';
  title: string;
  description: string;
  action?: ReactNode;
}

/** Shared layout for empty and error states. */
export function ListMessage({ icon: Icon, tone = 'muted', title, description, action }: ListMessageProps) {
  return (
    <div
      role={tone === 'danger' ? 'alert' : undefined}
      className="flex flex-col items-center gap-4 px-6 py-16 text-center"
    >
      <div
        className={cn(
          'flex size-14 items-center justify-center rounded-full',
          tone === 'danger' ? 'bg-destructive/10 text-destructive' : 'bg-muted text-muted-foreground'
        )}
      >
        <Icon className="size-7" />
      </div>
      <div className="space-y-1">
        <p className="font-medium">{title}</p>
        <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
      </div>
      {action}
    </div>
  );
}
