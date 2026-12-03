import { useQueries } from '@tanstack/react-query';
import { projectsApi } from '@/api/projects.api';
import { PROJECT_STATUS_VALUES } from '@/constants/projects.constants';
import { projectKeys } from '@/hooks/useProjects';
import type { GetAllProjectsParams, ProjectStatus } from '@/types/projects.types';

export type ProjectCountKey = 'total' | ProjectStatus;

const COUNT_QUERIES: { key: ProjectCountKey; params: GetAllProjectsParams }[] = [
  { key: 'total', params: { page: 1, limit: 1 } },
  ...PROJECT_STATUS_VALUES.map((status) => ({
    key: status,
    params: { page: 1, limit: 1, status },
  })),
];

/**
 * Reads the `count` of one-item queries to show totals per status.
 * The API already limits the results to what the signed-in role can see.
 */
export function useProjectStatusCounts() {
  const results = useQueries({
    queries: COUNT_QUERIES.map(({ params }) => ({
      queryKey: projectKeys.list(params),
      queryFn: () => projectsApi.getAll(params),
      staleTime: 1000 * 60 * 2,
    })),
  });

  const counts: Partial<Record<ProjectCountKey, number>> = {};
  COUNT_QUERIES.forEach(({ key }, index) => {
    const count = results[index]?.data?.count;
    if (count !== undefined) counts[key] = count;
  });

  return {
    counts,
    isPending: results.some((result) => result.isPending),
  };
}
