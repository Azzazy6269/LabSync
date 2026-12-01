import { UserAvatar } from '@/components/auth/profile/UserAvatar';
import { Badge } from '@/components/ui/badge';
import type { UserItem } from '@/types/users.types';

interface UserIdentityCellProps {
  user: UserItem;
  isSelf: boolean;
  onClick: () => void;
}

export function UserIdentityCell({ user, isSelf, onClick }: UserIdentityCellProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex min-w-0 items-center gap-3 rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <UserAvatar name={user.fullName} size="md" />
      <span className="min-w-0">
        <span className="flex items-center gap-2">
          <span className="truncate text-sm font-medium group-hover:underline">{user.fullName}</span>
          {isSelf && (
            <Badge variant="secondary" className="px-1.5 py-0 text-[10px]">
              You
            </Badge>
          )}
        </span>
        <span className="block truncate text-xs text-muted-foreground">{user.email}</span>
      </span>
    </button>
  );
}
