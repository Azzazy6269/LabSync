import { BookOpenCheck, FlaskConical, Hourglass, Library, type LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { TONE_CLASSES, type Tone } from '@/constants/auth.constants';
import type { ProjectCountKey } from '@/hooks/useProjectStatusCounts';
import { cn } from '@/lib/utils';

interface ProjectStatCardsProps {
  counts: Partial<Record<ProjectCountKey, number>>;
  isPending: boolean;
  /** Changes the first two cards to match what this role cares about. */
  audience?: 'researcher' | 'admin' | 'supervisor';
}

interface Stat {
  label: string;
  value: number | undefined;
  hint: string;
  icon: LucideIcon;
  tone: Tone;
}

export function ProjectStatCards({
  counts,
  isPending,
  audience = 'researcher',
}: ProjectStatCardsProps) {
  const {
    PENDING_ADMIN_APPROVAL: adminReview,
    PENDING_SUPERVISOR_ACKNOWLEDGEMENT: acknowledgement,
    PENDING_FINAL_APPROVAL: finalReview,
  } = counts;

  /** Undefined until every part has loaded. */
  const sum = (...values: (number | undefined)[]) =>
    values.every((value) => value !== undefined)
      ? values.reduce<number>((total, value) => total + (value ?? 0), 0)
      : undefined;

  const copy = {
    researcher: {
      totalHint: 'Everything you submitted',
      label: 'Awaiting review',
      value: sum(adminReview, acknowledgement, finalReview),
      hint: 'Waiting for a decision',
    },
    admin: {
      totalHint: 'All submitted research',
      label: 'Needs your review',
      value: adminReview,
      hint: 'Approve or reject',
    },
    supervisor: {
      totalHint: 'Assigned to you',
      label: 'Needs your action',
      value: sum(acknowledgement, finalReview),
      hint: 'Acknowledge or review',
    },
  }[audience];

  const stats: Stat[] = [
    { label: 'Total research', value: counts.total, hint: copy.totalHint, icon: Library, tone: 'neutral' },
    { label: copy.label, value: copy.value, hint: copy.hint, icon: Hourglass, tone: 'warning' },
    { label: 'In progress', value: counts.IN_PROGRESS, hint: 'Active research', icon: FlaskConical, tone: 'neutral' },
    { label: 'Published', value: counts.PUBLISHED, hint: 'Approved final papers', icon: BookOpenCheck, tone: 'success' },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(({ label, value, hint, icon: Icon, tone }) => (
        <Card key={label} className="gap-0 py-0">
          <CardContent className="flex items-center gap-4 p-4">
            <div
              className={cn(
                'flex size-11 shrink-0 items-center justify-center rounded-lg border',
                TONE_CLASSES[tone]
              )}
            >
              <Icon className="size-5" />
            </div>
            <div className="min-w-0 space-y-0.5">
              <p className="text-xs text-muted-foreground">{label}</p>
              {isPending && value === undefined ? (
                <Skeleton className="h-7 w-12" />
              ) : (
                <p className="text-2xl font-semibold leading-none tracking-tight">{value ?? '—'}</p>
              )}
              <p className="truncate text-xs text-muted-foreground">{hint}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
