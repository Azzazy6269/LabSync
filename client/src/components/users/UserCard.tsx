import type { UserActionKey } from '@/constants/users.constants';
import type { UserItem } from '@/types/users.types';
import { formatDate } from '@/utils/auth.utils';
import { UserActionsMenu } from './UserActionsMenu';
import { UserIdentityCell } from './UserIdentityCell';
import { UserRoleTag } from './UserRoleTag';
import { UserStatusBadge } from './UserStatusBadge';

interface UserCardProps {
  user: UserItem;
  isSelf: boolean;
  onView: (user: UserItem) => void;
  onChangeRole: (user: UserItem) => void;
  onAction: (user: UserItem, action: UserActionKey) => void;
}

/** One user as a card, used instead of table rows on small screens. */
export function UserCard({ user, isSelf, onView, onChangeRole, onAction }: UserCardProps) {
  return (
    <div className="flex items-start justify-between gap-3 border-b p-4 last:border-b-0">
      <div className="min-w-0 space-y-2.5">
        <UserIdentityCell user={user} isSelf={isSelf} onClick={() => onView(user)} />
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <UserRoleTag role={user.role} />
          <UserStatusBadge status={user.status} />
        </div>
        <p className="text-xs text-muted-foreground">
          {user.jobTitle}, joined {formatDate(user.createdAt)}
        </p>
      </div>
      <UserActionsMenu
        user={user}
        isSelf={isSelf}
        onView={() => onView(user)}
        onChangeRole={() => onChangeRole(user)}
        onAction={(action) => onAction(user, action)}
      />
    </div>
  );
}
