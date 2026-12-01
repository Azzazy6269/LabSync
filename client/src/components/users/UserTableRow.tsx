import { TableCell, TableRow } from '@/components/ui/table';
import type { UserActionKey } from '@/constants/users.constants';
import type { UserItem } from '@/types/users.types';
import { formatDate } from '@/utils/auth.utils';
import { UserActionsMenu } from './UserActionsMenu';
import { UserIdentityCell } from './UserIdentityCell';
import { UserRoleTag } from './UserRoleTag';
import { UserStatusBadge } from './UserStatusBadge';

interface UserTableRowProps {
  user: UserItem;
  isSelf: boolean;
  onView: (user: UserItem) => void;
  onChangeRole: (user: UserItem) => void;
  onAction: (user: UserItem, action: UserActionKey) => void;
}

export function UserTableRow({ user, isSelf, onView, onChangeRole, onAction }: UserTableRowProps) {
  return (
    <TableRow>
      <TableCell className="max-w-72 px-4 py-3.5">
        <UserIdentityCell user={user} isSelf={isSelf} onClick={() => onView(user)} />
      </TableCell>
      <TableCell className="px-4 py-3.5">
        <UserRoleTag role={user.role} />
      </TableCell>
      <TableCell className="px-4 py-3.5">
        <div className="flex flex-col items-start gap-1">
          <UserStatusBadge status={user.status} />
          {user.isEmailVerified === false && (
            <span className="text-xs text-amber-600 dark:text-amber-400">Email not verified</span>
          )}
        </div>
      </TableCell>
      <TableCell className="hidden px-4 py-3.5 text-sm text-muted-foreground lg:table-cell">
        {user.jobTitle}
      </TableCell>
      <TableCell className="hidden px-4 py-3.5 text-sm text-muted-foreground xl:table-cell">
        {formatDate(user.createdAt)}
      </TableCell>
      <TableCell className="px-4 py-3.5 text-right">
        <UserActionsMenu
          user={user}
          isSelf={isSelf}
          onView={() => onView(user)}
          onChangeRole={() => onChangeRole(user)}
          onAction={(action) => onAction(user, action)}
        />
      </TableCell>
    </TableRow>
  );
}
