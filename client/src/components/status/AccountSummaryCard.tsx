import { RoleBadge } from '@/components/auth/profile/RoleBadge';
import { StatusBadge } from '@/components/auth/profile/StatusBadge';
import { UserAvatar } from '@/components/auth/profile/UserAvatar';
import { Card, CardContent } from '@/components/ui/card';
import type { User } from '@/types/auth.types';

export function AccountSummaryCard({ user }: { user: User }) {
  return (
    <Card className="gap-0 py-0">
      <CardContent className="flex items-center gap-4 p-4">
        <UserAvatar name={user.fullName} size="md" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{user.fullName}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <RoleBadge role={user.role} />
          <StatusBadge status={user.status} />
        </div>
      </CardContent>
    </Card>
  );
}
