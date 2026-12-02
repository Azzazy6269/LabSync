import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { UserActionKey } from '@/constants/users.constants';
import { cn } from '@/lib/utils';
import type { UserItem } from '@/types/users.types';
import { formatDate } from '@/utils/auth.utils';
import { UserActionsMenu } from './UserActionsMenu';
import { UserRoleTag, UserStatusBadge } from './UserBadges';

interface UserHandlers {
  onView: (user: UserItem) => void;
  onChangeRole: (user: UserItem) => void;
  onAction: (user: UserItem, action: UserActionKey) => void;
}

interface UsersTableProps extends UserHandlers {
  users: UserItem[];
  currentUserId?: string;
  /** Dims the rows while a new page or filter is loading. */
  isRefreshing?: boolean;
}

interface UserEntryProps extends UserHandlers {
  user: UserItem;
  isSelf: boolean;
}

/** A table from the md breakpoint up, a list of cards below it. */
export function UsersTable({
  users,
  currentUserId,
  isRefreshing = false,
  ...handlers
}: UsersTableProps) {
  return (
    <>
      <div className="hidden md:block">
        <Table>
          <UsersTableHead />
          <TableBody className={cn('transition-opacity', isRefreshing && 'opacity-60')}>
            {users.map((user) => (
              <UserRow key={user.id} user={user} isSelf={user.id === currentUserId} {...handlers} />
            ))}
          </TableBody>
        </Table>
      </div>

      <div className={cn('transition-opacity md:hidden', isRefreshing && 'opacity-60')}>
        {users.map((user) => (
          <UserCard key={user.id} user={user} isSelf={user.id === currentUserId} {...handlers} />
        ))}
      </div>
    </>
  );
}

/** Same layout as UsersTable, with placeholders instead of data. */
export function UsersTableSkeleton({ rows = 8 }: { rows?: number }) {
  return (
    <div aria-busy="true" aria-label="Loading users">
      <div className="hidden md:block">
        <Table>
          <UsersTableHead />
          <TableBody>
            {Array.from({ length: rows }).map((_, index) => (
              <TableRow key={index}>
                <TableCell className="px-4 py-3.5">
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-36" />
                    <Skeleton className="h-4 w-48" />
                  </div>
                </TableCell>
                <TableCell className="px-4 py-3.5">
                  <Skeleton className="h-4 w-20" />
                </TableCell>
                <TableCell className="px-4 py-3.5">
                  <Skeleton className="h-5 w-28 rounded-full" />
                </TableCell>
                <TableCell className="hidden px-4 py-3.5 lg:table-cell">
                  <Skeleton className="h-4 w-28" />
                </TableCell>
                <TableCell className="hidden px-4 py-3.5 xl:table-cell">
                  <Skeleton className="h-4 w-24" />
                </TableCell>
                <TableCell className="px-4 py-3.5 text-right">
                  <Skeleton className="ml-auto size-8 rounded-md" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="md:hidden">
        {Array.from({ length: Math.min(rows, 5) }).map((_, index) => (
          <div key={index} className="flex items-start justify-between gap-3 border-b p-4 last:border-b-0">
            <div className="space-y-3">
              <div className="space-y-2">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-4 w-52" />
              </div>
              <div className="flex gap-4">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-5 w-28 rounded-full" />
              </div>
            </div>
            <Skeleton className="size-8 rounded-md" />
          </div>
        ))}
      </div>
    </div>
  );
}

const HEAD_CLASS = 'h-11 px-4 text-xs font-medium text-muted-foreground';

function UsersTableHead() {
  return (
    <TableHeader className="bg-muted/40">
      <TableRow className="hover:bg-transparent">
        <TableHead className={HEAD_CLASS}>User</TableHead>
        <TableHead className={HEAD_CLASS}>Role</TableHead>
        <TableHead className={HEAD_CLASS}>Status</TableHead>
        <TableHead className={cn(HEAD_CLASS, 'hidden lg:table-cell')}>Job title</TableHead>
        <TableHead className={cn(HEAD_CLASS, 'hidden xl:table-cell')}>Joined</TableHead>
        <TableHead className={cn(HEAD_CLASS, 'w-14 text-right')}>
          <span className="sr-only">Actions</span>
        </TableHead>
      </TableRow>
    </TableHeader>
  );
}

/** Name and email. Clicking opens the details sheet. */
function UserIdentity({ user, isSelf, onClick }: { user: UserItem; isSelf: boolean; onClick: () => void }) {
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

function UserRow({ user, isSelf, onView, onChangeRole, onAction }: UserEntryProps) {
  return (
    <TableRow>
      <TableCell className="max-w-72 px-4 py-3.5">
        <UserIdentity user={user} isSelf={isSelf} onClick={() => onView(user)} />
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

function UserCard({ user, isSelf, onView, onChangeRole, onAction }: UserEntryProps) {
  return (
    <div className="flex items-start justify-between gap-3 border-b p-4 last:border-b-0">
      <div className="min-w-0 space-y-2.5">
        <UserIdentity user={user} isSelf={isSelf} onClick={() => onView(user)} />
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
