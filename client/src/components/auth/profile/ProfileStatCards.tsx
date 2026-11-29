import { CalendarDays, CircleDot, MailCheck, ShieldCheck, type LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import {
  ROLE_META,
  STATUS_META,
  TONE_CLASSES,
  type Tone,
} from '@/constants/auth.constants';
import type { User } from '@/types/auth.types';
import { formatDate } from '@/utils/auth.utils';

interface Stat {
  icon: LucideIcon;
  label: string;
  value: string;
  tone: Tone;
}

export function ProfileStatCards({ user }: { user: User }) {
  const stats: Stat[] = [
    { icon: ShieldCheck, label: 'Role', value: ROLE_META[user.role].label, tone: 'neutral' },
    {
      icon: CircleDot,
      label: 'Account status',
      value: STATUS_META[user.status].label,
      tone: STATUS_META[user.status].tone,
    },
    {
      icon: MailCheck,
      label: 'Email',
      value: user.isEmailVerified ? 'Verified' : 'Not verified',
      tone: user.isEmailVerified ? 'success' : 'warning',
    },
    { icon: CalendarDays, label: 'Member since', value: formatDate(user.createdAt), tone: 'neutral' },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(({ icon: Icon, label, value, tone }) => (
        <Card key={label} className="gap-0 py-0">
          <CardContent className="flex items-center gap-4 p-4">
            <div
              className={cn(
                'flex size-10 shrink-0 items-center justify-center rounded-lg border',
                TONE_CLASSES[tone]
              )}
            >
              <Icon className="size-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="truncate text-sm font-semibold">{value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
