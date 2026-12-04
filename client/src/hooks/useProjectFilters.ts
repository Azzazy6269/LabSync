import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  PROJECT_STATUS_VALUES,
  PROJECTS_DEFAULT_PAGE_SIZE,
  PROJECTS_PAGE_SIZE_OPTIONS,
} from '@/constants/projects.constants';
import type { GetAllProjectsParams, ProjectStatus } from '@/types/projects.types';

export interface ProjectFiltersPatch {
  page?: number;
  limit?: number;
  status?: ProjectStatus | null;
  search?: string;
  field?: string;
}

/** Keeps page, status, search and field in the URL so a filtered list survives refresh and "back". */
export function useProjectFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const pageParam = Number(searchParams.get('page'));
  const page = Number.isInteger(pageParam) && pageParam >= 1 ? pageParam : 1;

  const limitParam = Number(searchParams.get('limit'));
  const limit = PROJECTS_PAGE_SIZE_OPTIONS.includes(limitParam)
    ? limitParam
    : PROJECTS_DEFAULT_PAGE_SIZE;

  const statusParam = searchParams.get('status');
  const status = PROJECT_STATUS_VALUES.find((value) => value === statusParam);

  const search = searchParams.get('q') ?? '';
  const field = searchParams.get('field') ?? '';

  const update = useCallback(
    (patch: ProjectFiltersPatch) => {
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          const write = (key: string, value: string | number | null | undefined) => {
            if (value === undefined || value === null || value === '') next.delete(key);
            else next.set(key, String(value));
          };

          if ('status' in patch) write('status', patch.status);
          if ('search' in patch) write('q', patch.search);
          if ('field' in patch) write('field', patch.field);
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

  const clear = useCallback(() => update({ status: null, search: '', field: '' }), [update]);

  const params = useMemo<GetAllProjectsParams>(
    () => ({
      page,
      limit,
      status,
      search: search || undefined,
      field: field || undefined,
    }),
    [page, limit, status, search, field]
  );

  return {
    params,
    page,
    limit,
    status,
    search,
    field,
    hasFilters: Boolean(status || search || field),
    update,
    clear,
  };
}
