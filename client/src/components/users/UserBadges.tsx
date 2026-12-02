import { StatusBadge } from '@/components/auth/profile/StatusBadge';
import { Badge } from '@/components/ui/badge';
import { ROLE_LABELS } from '@/constants/users.constants';
import { cn } from '@/lib/utils';
import type { UserRole } from '@/types/auth.types';
import type { AccountStatus } from '@/types/users.types';

const ROLE_DOT_CLASSES: Record<UserRole, string> = {
  ADMIN: 'bg-violet-500',
  SUPERVISOR: 'bg-sky-500',
  RESEARCHER: 'bg-teal-500',
  MEMBER: 'bg-slate-400',
};

/** Role as a colored dot and a short label. */
export function UserRoleTag({ role }: { role: UserRole }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm">
      <span className={cn('size-2 shrink-0 rounded-full', ROLE_DOT_CLASSES[role])} aria-hidden="true" />
      {ROLE_LABELS[role]}
    </span>
  );
}

/** The list API may omit `status`, so this handles the missing case. */
export function UserStatusBadge({ status }: { status?: AccountStatus }) {
  if (!status) {
    return (
      <Badge variant="outline" className="text-muted-foreground">
        No status
      </Badge>
    );
  }
  return <StatusBadge status={status} />;
}
