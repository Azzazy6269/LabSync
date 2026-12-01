import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  DEFAULT_PAGE_SIZE,
  PAGE_SIZE_OPTIONS,
  ROLE_FILTER_VALUES,
  STATUS_VALUES,
} from '@/constants/users.constants';
import type { AccountStatus, GetAllUsersParams, UserFilterRole } from '@/types/users.types';

export interface UserFiltersPatch {
  page?: number;
  limit?: number;
  role?: UserFilterRole | null;
  status?: AccountStatus | null;
  searchTerm?: string;
}

/** Keeps page, filters and search in the URL so a filtered list can be shared or refreshed. */
export function useUserFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const pageParam = Number(searchParams.get('page'));
  const page = Number.isInteger(pageParam) && pageParam >= 1 ? pageParam : 1;

  const limitParam = Number(searchParams.get('limit'));
  const limit = PAGE_SIZE_OPTIONS.includes(limitParam) ? limitParam : DEFAULT_PAGE_SIZE;

  const roleParam = searchParams.get('role');
  const role = ROLE_FILTER_VALUES.find((value) => value === roleParam);

  const statusParam = searchParams.get('status');
  const status = STATUS_VALUES.find((value) => value === statusParam);

  const searchTerm = searchParams.get('q') ?? '';

  const update = useCallback(
    (patch: UserFiltersPatch) => {
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          const write = (key: string, value: string | number | null | undefined) => {
            if (value === undefined || value === null || value === '') next.delete(key);
            else next.set(key, String(value));
          };

          if ('role' in patch) write('role', patch.role);
          if ('status' in patch) write('status', patch.status);
          if ('searchTerm' in patch) write('q', patch.searchTerm);
          if ('limit' in patch) write('limit', patch.limit);
          // Any change goes back to page 1 unless a page is given.
          write('page', patch.page && patch.page > 1 ? patch.page : null);

          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const clear = useCallback(
    () => update({ role: null, status: null, searchTerm: '' }),
    [update]
  );

  const params = useMemo<GetAllUsersParams>(
    () => ({ page, limit, role, status, searchTerm: searchTerm || undefined }),
    [page, limit, role, status, searchTerm]
  );

  return {
    params,
    page,
    limit,
    role,
    status,
    searchTerm,
    hasFilters: Boolean(role || status || searchTerm),
    update,
    clear,
  };
}
