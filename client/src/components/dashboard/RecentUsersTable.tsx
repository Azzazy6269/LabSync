import type { MouseEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { UserStatusBadge } from '@/components/users/UserBadges';
import { ROUTES } from '@/routes/paths';
import type { UserItem } from '@/types/users.types';

interface RecentUsersTableProps {
  users: UserItem[];
  currentUserId?: string;
}

interface UserEntryProps {
  user: UserItem;
  isSelf: boolean;
}

const getUserPath = (user: UserItem) =>
  `${ROUTES.ADMIN_USERS}?q=${encodeURIComponent(user.email)}`;

function useRowClick(path: string) {
  const navigate = useNavigate();

  return (event: MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest('a, button')) return;
    if (window.getSelection()?.toString()) return;
    navigate(path);
  };
}

export function RecentUsersTable({ users, currentUserId }: RecentUsersTableProps) {
  return (
    <>
      <div className="hidden sm:block">
        <Table>
          <RecentUsersTableHead />
          <TableBody>
            {users.map((user) => (
              <UserRow key={user.id} user={user} isSelf={user.id === currentUserId} />
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="sm:hidden">
        {users.map((user) => (
          <UserCard key={user.id} user={user} isSelf={user.id === currentUserId} />
        ))}
      </div>
    </>
  );
}

export function RecentUsersTableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div aria-busy="true" aria-label="Loading users" className="divide-y">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="flex items-center justify-between gap-4 px-4 py-3.5">
          <div className="space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3.5 w-44" />
          </div>
          <Skeleton className="h-5 w-24 rounded-full" />
        </div>
      ))}
    </div>
  );
}

const HEAD_CLASS = 'h-11 px-4 text-xs font-medium text-muted-foreground';

function RecentUsersTableHead() {
  return (
    <TableHeader className="bg-muted/40">
      <TableRow className="hover:bg-transparent">
        <TableHead className={HEAD_CLASS}>User</TableHead>
        <TableHead className={HEAD_CLASS}>Status</TableHead>
        <TableHead className="h-11 w-12 px-4 text-right">
          <span className="sr-only">Actions</span>
        </TableHead>
      </TableRow>
    </TableHeader>
  );
}

function UserIdentity({ user, isSelf }: UserEntryProps) {
  return (
    <Link
      to={getUserPath(user)}
      className="group block min-w-0 max-w-full rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="flex items-center gap-2">
        <span className="truncate text-sm font-medium group-hover:underline">{user.fullName}</span>
        {isSelf && (
          <Badge variant="secondary" className="shrink-0 px-1.5 py-0 text-[10px]">
            You
          </Badge>
        )}
      </span>
      <span className="block truncate text-xs text-muted-foreground">{user.email}</span>
    </Link>
  );
}

function OpenButton({ user }: { user: UserItem }) {
  return (
    <Link
      to={getUserPath(user)}
      className={buttonVariants({ variant: 'ghost', size: 'icon' })}
      aria-label={`View ${user.fullName}`}
    >
      <ChevronRight className="size-4" />
    </Link>
  );
}

function UserRow({ user, isSelf }: UserEntryProps) {
  const handleClick = useRowClick(getUserPath(user));

  return (
    <TableRow onClick={handleClick} className="cursor-pointer">
      <TableCell className="max-w-56 px-4 py-3.5">
        <UserIdentity user={user} isSelf={isSelf} />
      </TableCell>
      <TableCell className="px-4 py-3.5">
        <UserStatusBadge status={user.status} />
      </TableCell>
      <TableCell className="px-4 py-3.5 text-right">
        <OpenButton user={user} />
      </TableCell>
    </TableRow>
  );
}

function UserCard({ user, isSelf }: UserEntryProps) {
  const handleClick = useRowClick(getUserPath(user));

  return (
    <div
      onClick={handleClick}
      className="flex cursor-pointer items-center justify-between gap-3 border-b p-4 last:border-b-0"
    >
      <div className="min-w-0 space-y-2">
        <UserIdentity user={user} isSelf={isSelf} />
        <UserStatusBadge status={user.status} />
      </div>
      <OpenButton user={user} />
    </div>
  );
}