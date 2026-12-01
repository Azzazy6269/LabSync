import type { UserActionKey } from '@/constants/users.constants';
import { cn } from '@/lib/utils';
import type { UserItem } from '@/types/users.types';
import { UserCard } from './UserCard';

interface UsersCardListProps {
  users: UserItem[];
  currentUserId?: string;
  isRefreshing?: boolean;
  onView: (user: UserItem) => void;
  onChangeRole: (user: UserItem) => void;
  onAction: (user: UserItem, action: UserActionKey) => void;
}

export function UsersCardList({
  users,
  currentUserId,
  isRefreshing = false,
  onView,
  onChangeRole,
  onAction,
}: UsersCardListProps) {
  return (
    <div className={cn('transition-opacity md:hidden', isRefreshing && 'opacity-60')}>
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          isSelf={user.id === currentUserId}
          onView={onView}
          onChangeRole={onChangeRole}
          onAction={onAction}
        />
      ))}
    </div>
  );
}
