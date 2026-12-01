import { Table, TableBody } from '@/components/ui/table';
import type { UserActionKey } from '@/constants/users.constants';
import { cn } from '@/lib/utils';
import type { UserItem } from '@/types/users.types';
import { UserTableRow } from './UserTableRow';
import { UsersCardList } from './UsersCardList';
import { UsersTableHeader } from './UsersTableHeader';

interface UsersTableProps {
  users: UserItem[];
  currentUserId?: string;
  /** Dims the rows while a new page or filter is loading. */
  isRefreshing?: boolean;
  onView: (user: UserItem) => void;
  onChangeRole: (user: UserItem) => void;
  onAction: (user: UserItem, action: UserActionKey) => void;
}

/** A table from the md breakpoint up, a list of cards below it. */
export function UsersTable({
  users,
  currentUserId,
  isRefreshing = false,
  onView,
  onChangeRole,
  onAction,
}: UsersTableProps) {
  return (
    <>
      <div className="hidden md:block">
        <Table>
          <UsersTableHeader />
          <TableBody className={cn('transition-opacity', isRefreshing && 'opacity-60')}>
            {users.map((user) => (
              <UserTableRow
                key={user.id}
                user={user}
                isSelf={user.id === currentUserId}
                onView={onView}
                onChangeRole={onChangeRole}
                onAction={onAction}
              />
            ))}
          </TableBody>
        </Table>
      </div>

      <UsersCardList
        users={users}
        currentUserId={currentUserId}
        isRefreshing={isRefreshing}
        onView={onView}
        onChangeRole={onChangeRole}
        onAction={onAction}
      />
    </>
  );
}
