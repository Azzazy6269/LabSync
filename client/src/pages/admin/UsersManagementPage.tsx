import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { TablePagination } from '@/components/shared/TablePagination';
import { EditUserDialog } from '@/components/users/EditUserDialog';
import { PendingApprovalsBanner } from '@/components/users/PendingApprovalsBanner';
import { UserActionConfirm, type UserActionTarget } from '@/components/users/UserActionConfirm';
import { UserDetailsSheet } from '@/components/users/UserDetailsSheet';
import { UserStatCards } from '@/components/users/UserStatCards';
import { UserStatusTabs } from '@/components/users/UserStatusTabs';
import { UsersEmptyState } from '@/components/users/UsersEmptyState';
import { UsersErrorState } from '@/components/users/UsersErrorState';
import { UsersPageHeader } from '@/components/users/UsersPageHeader';
import { UsersTable } from '@/components/users/UsersTable';
import { UsersTableSkeleton } from '@/components/users/UsersTableSkeleton';
import { UsersToolbar } from '@/components/users/UsersToolbar';
import { PAGE_SIZE_OPTIONS, type UserActionKey } from '@/constants/users.constants';
import { getErrorMessage, useAuth } from '@/hooks/useAuth';
import { useUserFilters } from '@/hooks/useUserFilters';
import { useUserStatusCounts } from '@/hooks/useUserStatusCounts';
import { userKeys, useUsers } from '@/hooks/useUsers';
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
  const [editTarget, setEditTarget] = useState<UserItem | null>(null);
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

  const handleEdit = (user: UserItem) => {
    setDetailsId(null);
    setEditTarget(user);
  };

  const handleAction = (user: UserItem, action: UserActionKey) => {
    setDetailsId(null);
    setActionTarget({ user, action });
  };

  const renderList = () => {
    if (usersQuery.isPending) return <UsersTableSkeleton rows={Math.min(limit, 8)} />;

    if (usersQuery.isError) {
      return (
        <UsersErrorState
          message={getErrorMessage(usersQuery.error)}
          onRetry={() => void usersQuery.refetch()}
          isRetrying={usersQuery.isRefetching}
        />
      );
    }

    if (users.length === 0) return <UsersEmptyState hasFilters={hasFilters} onClear={clear} />;

    return (
      <UsersTable
        users={users}
        currentUserId={me?.id}
        isRefreshing={usersQuery.isPlaceholderData}
        onView={(user) => setDetailsId(user.id)}
        onEdit={handleEdit}
        onAction={handleAction}
      />
    );
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <UsersPageHeader
        isRefreshing={usersQuery.isFetching}
        onRefresh={() => void queryClient.invalidateQueries({ queryKey: userKeys.lists() })}
      />

      <UserStatCards counts={counts} isPending={countsPending} />

      {showPendingBanner && (
        <PendingApprovalsBanner
          count={pendingCount}
          onReview={() => update({ status: 'PENDING_ADMIN_APPROVAL' })}
        />
      )}

      <div className="space-y-4">
        <UsersToolbar
          searchTerm={searchTerm}
          role={role}
          hasFilters={hasFilters}
          onSearchChange={(value) => update({ searchTerm: value })}
          onRoleChange={(value) => update({ role: value ?? null })}
          onClear={clear}
        />

        <UserStatusTabs
          value={status}
          counts={counts}
          onChange={(value) => update({ status: value ?? null })}
        />

        <Card className="gap-0 overflow-hidden py-0">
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
      </div>

      <UserDetailsSheet
        userId={detailsId}
        currentUserId={me?.id}
        onOpenChange={(open) => !open && setDetailsId(null)}
        onEdit={handleEdit}
        onAction={handleAction}
      />

      <EditUserDialog user={editTarget} onOpenChange={(open) => !open && setEditTarget(null)} />

      <UserActionConfirm target={actionTarget} onClose={() => setActionTarget(null)} />
    </div>
  );
}
