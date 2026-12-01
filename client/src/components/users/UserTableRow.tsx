import { RoleBadge } from '@/components/auth/profile/RoleBadge';
import { TableCell, TableRow } from '@/components/ui/table';
import type { UserActionKey } from '@/constants/users.constants';
import type { UserItem } from '@/types/users.types';
import { formatDate } from '@/utils/auth.utils';
import { UserActionsMenu } from './UserActionsMenu';
import { UserIdentityCell } from './UserIdentityCell';
import { UserStatusBadge } from './UserStatusBadge';

interface UserTableRowProps {
  user: UserItem;
  isSelf: boolean;
  onView: (user: UserItem) => void;
  onEdit: (user: UserItem) => void;
  onAction: (user: UserItem, action: UserActionKey) => void;
}

export function UserTableRow({ user, isSelf, onView, onEdit, onAction }: UserTableRowProps) {
  return (
    <TableRow>
      <TableCell className="min-w-56">
        <UserIdentityCell user={user} isSelf={isSelf} onClick={() => onView(user)} />
      </TableCell>
      <TableCell>
        <RoleBadge role={user.role} />
      </TableCell>
      <TableCell>
        <div className="flex flex-col items-start gap-1">
          <UserStatusBadge status={user.status} />
          {user.isEmailVerified === false && (
            <span className="text-xs text-amber-600 dark:text-amber-400">Email not verified</span>
          )}
        </div>
      </TableCell>
      <TableCell className="hidden lg:table-cell">
        <p className="text-sm">{user.jobTitle}</p>
        <p className="text-xs text-muted-foreground">{user.phone}</p>
      </TableCell>
      <TableCell className="hidden text-sm text-muted-foreground md:table-cell">
        {formatDate(user.createdAt)}
      </TableCell>
      <TableCell className="text-right">
        <UserActionsMenu
          user={user}
          isSelf={isSelf}
          onView={() => onView(user)}
          onEdit={() => onEdit(user)}
          onAction={(action) => onAction(user, action)}
        />
      </TableCell>
    </TableRow>
  );
}
