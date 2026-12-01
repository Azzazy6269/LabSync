import { useQueries } from '@tanstack/react-query';
import { usersApi } from '@/api/users.api';
import { userKeys } from '@/hooks/useUsers';
import type { AccountStatus, GetAllUsersParams } from '@/types/users.types';

export type UserCountKey = 'total' | AccountStatus;

const COUNT_QUERIES: { key: UserCountKey; params: GetAllUsersParams }[] = [
  { key: 'total', params: { page: 1, limit: 1 } },
  { key: 'PENDING_ADMIN_APPROVAL', params: { page: 1, limit: 1, status: 'PENDING_ADMIN_APPROVAL' } },
  { key: 'APPROVED', params: { page: 1, limit: 1, status: 'APPROVED' } },
  { key: 'SUSPENDED', params: { page: 1, limit: 1, status: 'SUSPENDED' } },
  { key: 'REJECTED', params: { page: 1, limit: 1, status: 'REJECTED' } },
];

/**
 * Reads the `count` of one-item queries to show totals per status.
 * They share the ['users', 'list', ...] key prefix, so any status change refreshes them.
 */
export function useUserStatusCounts() {
  const results = useQueries({
    queries: COUNT_QUERIES.map(({ params }) => ({
      queryKey: userKeys.list(params),
      queryFn: async () => (await usersApi.getAll(params)).data,
      staleTime: 1000 * 60 * 2,
    })),
  });

  const counts: Partial<Record<UserCountKey, number>> = {};
  COUNT_QUERIES.forEach(({ key }, index) => {
    const count = results[index]?.data?.count;
    if (count !== undefined) counts[key] = count;
  });

  return {
    counts,
    isPending: results.some((result) => result.isPending),
  };
}
