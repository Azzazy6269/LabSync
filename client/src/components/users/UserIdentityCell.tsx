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
      className="group block min-w-0 max-w-full rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="flex items-center gap-2">
        <span className="truncate text-sm font-medium group-hover:underline">{user.fullName}</span>
        {isSelf && (
          <Badge variant="secondary" className="px-1.5 py-0 text-[10px]">
            You
          </Badge>
        )}
      </span>
      <span className="block truncate text-sm text-muted-foreground">{user.email}</span>
    </button>
  );
}
