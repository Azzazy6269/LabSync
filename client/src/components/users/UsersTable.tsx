import { Table, TableBody } from '@/components/ui/table';
import type { UserActionKey } from '@/constants/users.constants';
import { cn } from '@/lib/utils';
import type { UserItem } from '@/types/users.types';
import { UserTableRow } from './UserTableRow';
import { UsersTableHeader } from './UsersTableHeader';

interface UsersTableProps {
  users: UserItem[];
  currentUserId?: string;
  /** Dims the rows while a new page or filter is loading. */
  isRefreshing?: boolean;
  onView: (user: UserItem) => void;
  onEdit: (user: UserItem) => void;
  onAction: (user: UserItem, action: UserActionKey) => void;
}

export function UsersTable({
  users,
  currentUserId,
  isRefreshing = false,
  onView,
  onEdit,
  onAction,
}: UsersTableProps) {
  return (
    <Table>
      <UsersTableHeader />
      <TableBody className={cn('transition-opacity', isRefreshing && 'opacity-60')}>
        {users.map((user) => (
          <UserTableRow
            key={user.id}
            user={user}
            isSelf={user.id === currentUserId}
            onView={onView}
            onEdit={onEdit}
            onAction={onAction}
          />
        ))}
      </TableBody>
    </Table>
  );
}
