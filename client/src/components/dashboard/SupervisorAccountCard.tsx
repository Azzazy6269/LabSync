import { Briefcase, Mail, UserRound } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { UserRoleTag } from '@/components/users/UserBadges';
import type { User } from '@/types/auth.types';

interface SupervisorAccountCardProps {
  user: User | null;
  isPending: boolean;
}

export function SupervisorAccountCard({ user, isPending }: SupervisorAccountCardProps) {
  if (isPending && !user) {
    return (
      <Card className="py-0">
        <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Skeleton className="size-12 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-5 w-44" />
              <Skeleton className="h-4 w-60" />
            </div>
          </div>
          <Skeleton className="h-6 w-24 rounded-full" />
        </CardContent>
      </Card>
    );
  }

  if (!user) return null;

  return (
    <Card className="py-0">
      <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-full border bg-muted/50 text-muted-foreground">
            <UserRound className="size-5" />
          </div>

          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="truncate text-lg font-semibold tracking-tight">{user.fullName}</h2>
              <UserRoleTag role={user.role} />
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              {user.jobTitle && (
                <span className="inline-flex items-center gap-1.5">
                  <Briefcase className="size-3.5 shrink-0" />
                  <span className="truncate">{user.jobTitle}</span>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Mail className="size-3.5 shrink-0" />
                <span className="truncate">{user.email}</span>
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}