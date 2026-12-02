import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import {
  LoaderCircle,
  RefreshCw,
  SearchX,
  TriangleAlert,
  UserPlus,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { AuthAlert } from '@/components/auth/common/AuthAlert';
import { TablePagination } from '@/components/shared/TablePagination';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChangeRoleDialog } from '@/components/users/ChangeRoleDialog';
import { UserActionConfirm, type UserActionTarget } from '@/components/users/UserActionConfirm';
import { UserDetailsSheet } from '@/components/users/UserDetailsSheet';
import { UserStatCards } from '@/components/users/UserStatCards';
import { UsersFilters } from '@/components/users/UsersFilters';
import { UsersTable, UsersTableSkeleton } from '@/components/users/UsersTable';
import { PAGE_SIZE_OPTIONS, type UserActionKey } from '@/constants/users.constants';
import { getErrorMessage, useAuth } from '@/hooks/useAuth';
import { useUserFilters } from '@/hooks/useUserFilters';
import { useUserStatusCounts } from '@/hooks/useUserStatusCounts';
import { userKeys, useUsers } from '@/hooks/useUsers';
import { cn } from '@/lib/utils';
import { ROUTES } from '@/routes/paths';
import type { UserItem } from '@/types/users.types';

/** Admin only. The route is protected by <RoleGuard allowedRoles={['ADMIN']} /> in AppRouter. */
export function UsersManagementPage() {
  const queryClient = useQueryClient();
  const { user: me } = useAuth();
  const { params, page, limit, role, status, searchTerm, hasFilters, update, clear } =
    useUserFilters();

  const usersQuery = useUsers(params);
  const { counts, isPending: countsPending } = useUserStatusCounts();

  const [detailsId, setDetailsId] = useState<string | null>(null);
  const [roleTarget, setRoleTarget] = useState<UserItem | null>(null);
  const [actionTarget, setActionTarget] = useState<UserActionTarget | null>(null);

  const data = usersQuery.data;
  const users = data?.users ?? [];
  const total = data?.count ?? 0;
  const pageCount = data?.NumOfPages ?? 1;

  // If the current page became empty (e.g. the last row was deleted), step back.
  useEffect(() => {
    if (data && data.users.length === 0 && page > 1) {
      update({ page: Math.max(1, Math.min(page - 1, data.NumOfPages || 1)) });
    }
  }, [data, page, update]);

  const pendingCount = counts.PENDING_ADMIN_APPROVAL ?? 0;
  const showPendingBanner = pendingCount > 0 && status !== 'PENDING_ADMIN_APPROVAL';

  const handleChangeRole = (user: UserItem) => {
    setDetailsId(null);
    setRoleTarget(user);
  };

  const handleAction = (user: UserItem, action: UserActionKey) => {
    setDetailsId(null);
    setActionTarget({ user, action });
  };

  const renderList = () => {
    if (usersQuery.isPending) return <UsersTableSkeleton rows={Math.min(limit, 8)} />;

    if (usersQuery.isError) {
      return (
        <ListMessage
          icon={TriangleAlert}
          tone="danger"
          title="We couldn’t load the users"
          description={getErrorMessage(usersQuery.error)}
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => void usersQuery.refetch()}
              disabled={usersQuery.isRefetching}
            >
              {usersQuery.isRefetching ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
              Try again
            </Button>
          }
        />
      );
    }

    if (users.length === 0) {
      return (
        <ListMessage
          icon={hasFilters ? SearchX : Users}
          title={hasFilters ? 'No users match these filters' : 'No users yet'}
          description={
            hasFilters
              ? 'Try a different search term, or remove a filter to see more people.'
              : 'New sign-up requests will appear here once people register.'
          }
          action={
            hasFilters ? (
              <Button variant="outline" size="sm" onClick={clear}>
                Clear filters
              </Button>
            ) : undefined
          }
        />
      );
    }

    return (
      <UsersTable
        users={users}
        currentUserId={me?.id}
        isRefreshing={usersQuery.isPlaceholderData}
        onView={(user) => setDetailsId(user.id)}
        onChangeRole={handleChangeRole}
        onAction={handleAction}
      />
    );
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">User management</h1>
          <p className="text-sm text-muted-foreground">
            Review sign-up requests, change roles and control who can access the lab workspace.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={usersQuery.isFetching}
            onClick={() => void queryClient.invalidateQueries({ queryKey: userKeys.lists() })}
          >
            {usersQuery.isFetching ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
            Refresh
          </Button>
          <Link to={ROUTES.ADMIN_CREATE_ADMIN} className={buttonVariants({ size: 'sm' })}>
            <UserPlus />
            Create admin
          </Link>
        </div>
      </div>

      <UserStatCards counts={counts} isPending={countsPending} />

      {showPendingBanner && (
        <AuthAlert
          tone="warning"
          title={
            pendingCount === 1
              ? '1 account is waiting for approval'
              : `${pendingCount} accounts are waiting for approval`
          }
          action={
            <Button
              size="sm"
              variant="outline"
              onClick={() => update({ status: 'PENDING_ADMIN_APPROVAL' })}
            >
              Review pending requests
            </Button>
          }
        >
          These people verified their email and can’t sign in until an administrator approves them.
        </AuthAlert>
      )}

      <Card className="gap-0 overflow-hidden py-0">
        <UsersFilters
          status={status}
          role={role}
          searchTerm={searchTerm}
          counts={counts}
          hasFilters={hasFilters}
          onStatusChange={(value) => update({ status: value ?? null })}
          onRoleChange={(value) => update({ role: value ?? null })}
          onSearchChange={(value) => update({ searchTerm: value })}
          onClear={clear}
        />

        {renderList()}

        {users.length > 0 && (
          <TablePagination
            page={page}
            pageCount={pageCount}
            total={total}
            pageSize={limit}
            pageSizeOptions={PAGE_SIZE_OPTIONS}
            itemLabel="users"
            disabled={usersQuery.isPlaceholderData}
            onPageChange={(next) => update({ page: next })}
            onPageSizeChange={(size) => update({ limit: size })}
          />
        )}
      </Card>

      <UserDetailsSheet
        userId={detailsId}
        currentUserId={me?.id}
        onOpenChange={(open) => !open && setDetailsId(null)}
        onChangeRole={handleChangeRole}
        onAction={handleAction}
      />

      <ChangeRoleDialog user={roleTarget} onOpenChange={(open) => !open && setRoleTarget(null)} />

      <UserActionConfirm target={actionTarget} onClose={() => setActionTarget(null)} />
    </div>
  );
}

interface ListMessageProps {
  icon: LucideIcon;
  tone?: 'muted' | 'danger';
  title: string;
  description: string;
  action?: ReactNode;
}

/** Empty and error states of the list share this layout. */
function ListMessage({ icon: Icon, tone = 'muted', title, description, action }: ListMessageProps) {
  return (
    <div
      role={tone === 'danger' ? 'alert' : undefined}
      className="flex flex-col items-center gap-4 px-6 py-16 text-center"
    >
      <div
        className={cn(
          'flex size-14 items-center justify-center rounded-full',
          tone === 'danger' ? 'bg-destructive/10 text-destructive' : 'bg-muted text-muted-foreground'
        )}
      >
        <Icon className="size-7" />
      </div>
      <div className="space-y-1">
        <p className="font-medium">{title}</p>
        <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
      </div>
      {action}
    </div>
  );
}
