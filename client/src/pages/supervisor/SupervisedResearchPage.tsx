import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { FlaskConical, LoaderCircle, RefreshCw, SearchX, TriangleAlert } from 'lucide-react';
import { AuthAlert } from '@/components/auth/common/AuthAlert';
import { ProjectStatCards } from '@/components/projects/ProjectStatCards';
import { ProjectsFilters } from '@/components/projects/ProjectsFilters';
import { ProjectsTable, ProjectsTableSkeleton } from '@/components/projects/ProjectsTable';
import { ListMessage } from '@/components/shared/ListMessage';
import { TablePagination } from '@/components/shared/TablePagination';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  PROJECTS_PAGE_SIZE_OPTIONS,
  SUPERVISOR_STATUS_VALUES,
} from '@/constants/projects.constants';
import { useProjectFilters } from '@/hooks/useProjectFilters';
import { projectKeys, useProjects } from '@/hooks/useProjects';
import { useProjectStatusCounts } from '@/hooks/useProjectStatusCounts';
import { getSupervisorResearchPath } from '@/routes/paths';
import { getResearchErrorMessage } from '@/utils/projects.utils';

/** Supervisor only. The API returns only the research assigned to this supervisor. */
export function SupervisedResearchPage() {
  const queryClient = useQueryClient();
  const { params, page, limit, status, search, field, hasFilters, update, clear } =
    useProjectFilters();

  const projectsQuery = useProjects(params);
  const { counts, isPending: countsPending } = useProjectStatusCounts();

  const data = projectsQuery.data;
  const projects = data?.data ?? [];
  const total = data?.count ?? 0;
  const pageCount = data?.pagination.totalPages ?? 1;

  const awaitingCount = counts.PENDING_SUPERVISOR_ACKNOWLEDGEMENT ?? 0;
  const showAwaitingBanner =
    awaitingCount > 0 && status !== 'PENDING_SUPERVISOR_ACKNOWLEDGEMENT';

  // A shared or old URL can point past the last page.
  useEffect(() => {
    if (data && data.data.length === 0 && page > 1) {
      update({ page: Math.max(1, Math.min(page - 1, data.pagination.totalPages)) });
    }
  }, [data, page, update]);

  const renderList = () => {
    if (projectsQuery.isPending) return <ProjectsTableSkeleton rows={Math.min(limit, 8)} />;

    if (projectsQuery.isError) {
      return (
        <ListMessage
          icon={TriangleAlert}
          tone="danger"
          title="We couldn’t load the research"
          description={getResearchErrorMessage(projectsQuery.error)}
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => void projectsQuery.refetch()}
              disabled={projectsQuery.isRefetching}
            >
              {projectsQuery.isRefetching ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
              Try again
            </Button>
          }
        />
      );
    }

    if (projects.length === 0) {
      return (
        <ListMessage
          icon={hasFilters ? SearchX : FlaskConical}
          title={hasFilters ? 'No research matches these filters' : 'No research yet'}
          description={
            hasFilters
              ? 'Try a different search term, or remove a filter.'
              : 'Research appears here once an administrator assigns it to you.'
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
      <ProjectsTable
        projects={projects}
        person="author"
        getDetailsPath={getSupervisorResearchPath}
        isRefreshing={projectsQuery.isPlaceholderData}
        clickableRows
      />
    );
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Supervised research</h1>
          <p className="text-sm text-muted-foreground">
            Acknowledge new assignments and follow the research you supervise.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="self-start sm:self-auto"
          disabled={projectsQuery.isFetching}
          onClick={() => void queryClient.invalidateQueries({ queryKey: projectKeys.lists() })}
        >
          {projectsQuery.isFetching ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
          Refresh
        </Button>
      </div>

      <ProjectStatCards counts={counts} isPending={countsPending} audience="supervisor" />

      {showAwaitingBanner && (
        <AuthAlert
          tone="warning"
          title={
            awaitingCount === 1
              ? '1 research is waiting for your acknowledgement'
              : `${awaitingCount} research items are waiting for your acknowledgement`
          }
          action={
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                update({ status: 'PENDING_SUPERVISOR_ACKNOWLEDGEMENT', search: '', field: '' })
              }
            >
              Show them
            </Button>
          }
        >
          Work starts once you acknowledge the assignment.
        </AuthAlert>
      )}

      <Card className="gap-0 overflow-hidden py-0">
        <ProjectsFilters
          status={status}
          search={search}
          field={field}
          counts={counts}
          statuses={SUPERVISOR_STATUS_VALUES}
          hasFilters={hasFilters}
          onStatusChange={(value) => update({ status: value ?? null })}
          onSearchChange={(value) => update({ search: value })}
          onFieldChange={(value) => update({ field: value ?? '' })}
          onClear={clear}
        />

        {renderList()}

        {projects.length > 0 && (
          <TablePagination
            page={page}
            pageCount={pageCount}
            total={total}
            pageSize={limit}
            pageSizeOptions={PROJECTS_PAGE_SIZE_OPTIONS}
            itemLabel="research items"
            disabled={projectsQuery.isPlaceholderData}
            onPageChange={(next) => update({ page: next })}
            onPageSizeChange={(size) => update({ limit: size })}
          />
        )}
      </Card>
    </div>
  );
}
