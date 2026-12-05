import { Activity, FlaskConical, UserCheck, Users, type LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { TONE_CLASSES, type Tone } from '@/constants/auth.constants';
import type { ProjectCountKey } from '@/hooks/useProjectStatusCounts';
import type { UserCountKey } from '@/hooks/useUserStatusCounts';
import { cn } from '@/lib/utils';

interface DashboardStatCardsProps {
  userCounts: Partial<Record<UserCountKey, number>>;
  isUsersPending: boolean;
  projectCounts: Partial<Record<ProjectCountKey, number>>;
  isProjectsPending: boolean;
}

interface StatItem {
  label: string;
  value: number | undefined;
  hint: string;
  icon: LucideIcon;
  tone: Tone;
  isPending: boolean;
}

export function DashboardStatCards({
  userCounts,
  isUsersPending,
  projectCounts,
  isProjectsPending,
}: DashboardStatCardsProps) {
  const stats: StatItem[] = [
    {
      label: 'Total users',
      value: userCounts.total,
      hint: 'All registered accounts',
      icon: Users,
      tone: 'neutral',
      isPending: isUsersPending,
    },
    {
      label: 'Active users',
      value: userCounts.APPROVED,
      hint: 'Approved accounts',
      icon: UserCheck,
      tone: 'success',
      isPending: isUsersPending,
    },
    {
      label: 'Total research',
      value: projectCounts.total,
      hint: 'All submitted proposals',
      icon: FlaskConical,
      tone: 'neutral',
      isPending: isProjectsPending,
    },
    {
      label: 'In progress',
      value: projectCounts.IN_PROGRESS,
      hint: 'Active research projects',
      icon: Activity,
      tone: 'warning',
      isPending: isProjectsPending,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(({ label, value, hint, icon: Icon, tone, isPending }) => (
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