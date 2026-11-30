import { Clock, ShieldBan, UserCheck, Users, type LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { TONE_CLASSES, type Tone } from '@/constants/auth.constants';
import type { UserCountKey } from '@/hooks/useUserStatusCounts';
import { cn } from '@/lib/utils';

interface UserStatCardsProps {
  counts: Partial<Record<UserCountKey, number>>;
  isPending: boolean;
}

interface Stat {
  label: string;
  value: number | undefined;
  hint: string;
  icon: LucideIcon;
  tone: Tone;
}

export function UserStatCards({ counts, isPending }: UserStatCardsProps) {
  const restricted =
    counts.SUSPENDED !== undefined && counts.REJECTED !== undefined
      ? counts.SUSPENDED + counts.REJECTED
      : undefined;

  const stats: Stat[] = [
    { label: 'Total users', value: counts.total, hint: 'All registered accounts', icon: Users, tone: 'neutral' },
    { label: 'Awaiting approval', value: counts.PENDING_ADMIN_APPROVAL, hint: 'Need an admin decision', icon: Clock, tone: 'warning' },
    { label: 'Active', value: counts.APPROVED, hint: 'Approved accounts', icon: UserCheck, tone: 'success' },
    { label: 'Restricted', value: restricted, hint: 'Suspended or rejected', icon: ShieldBan, tone: 'danger' },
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
