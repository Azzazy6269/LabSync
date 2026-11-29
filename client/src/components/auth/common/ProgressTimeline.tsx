import { Check, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export type TimelineStatus = 'done' | 'current' | 'upcoming';

export interface TimelineItem {
  title: string;
  description: string;
  icon: LucideIcon;
  status: TimelineStatus;
}

const BULLET_CLASSES: Record<TimelineStatus, string> = {
  done: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  current: 'border-primary bg-primary/10 text-primary',
  upcoming: 'border-border text-muted-foreground',
};

export function ProgressTimeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol>
      {items.map(({ title, description, icon: Icon, status }, index) => (
        <li
          key={title}
          aria-current={status === 'current' ? 'step' : undefined}
          className="relative flex gap-4 pb-6 last:pb-0"
        >
          {index < items.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-4 top-8 w-px -translate-x-1/2 bg-border"
            />
          )}
          <span
            className={cn(
              'relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border bg-background',
              BULLET_CLASSES[status]
            )}
          >
            {status === 'done' ? <Check className="size-4" /> : <Icon className="size-4" />}
          </span>
          <div className="pt-1">
            <p
              className={cn(
                'text-sm font-medium',
                status === 'upcoming' && 'text-muted-foreground'
              )}
            >
              {title}
            </p>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
