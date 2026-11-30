import { StatusBadge } from '@/components/auth/profile/StatusBadge';
import { Badge } from '@/components/ui/badge';
import type { AccountStatus } from '@/types/users.types';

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
