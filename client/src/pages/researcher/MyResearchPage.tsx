import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { FilePlus, FlaskConical, LoaderCircle, RefreshCw, SearchX, TriangleAlert } from 'lucide-react';
import { ProjectStatCards } from '@/components/projects/ProjectStatCards';
import { ProjectsFilters } from '@/components/projects/ProjectsFilters';
import { ProjectsTable, ProjectsTableSkeleton } from '@/components/projects/ProjectsTable';
import { ListMessage } from '@/components/shared/ListMessage';
import { TablePagination } from '@/components/shared/TablePagination';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { PROJECTS_PAGE_SIZE_OPTIONS } from '@/constants/projects.constants';
import { useProjectFilters } from '@/hooks/useProjectFilters';
import { projectKeys, useProjects } from '@/hooks/useProjects';
import { useProjectStatusCounts } from '@/hooks/useProjectStatusCounts';
import { getResearcherResearchPath, ROUTES } from '@/routes/paths';
import { getResearchErrorMessage } from '@/utils/projects.utils';

/** Researcher only. The API returns only the research this user submitted. */
export function MyProjectsPage() {
  const queryClient = useQueryClient();
  const { params, page, limit, status, search, hasFilters, update, clear } = useProjectFilters();

  const projectsQuery = useProjects(params);
  const { counts, isPending: countsPending } = useProjectStatusCounts();

  const data = projectsQuery.data;
  const projects = data?.data ?? [];
  const total = data?.count ?? 0;
  const pageCount = data?.pagination.totalPages ?? 1;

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
          title="We couldn’t load your research"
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
              : 'Submit your first proposal to get started.'
          }
          action={
            hasFilters ? (
              <Button variant="outline" size="sm" onClick={clear}>
                Clear filters
              </Button>
            ) : (
              <Link to={ROUTES.RESEARCHER_SUBMIT_RESEARCH} className={buttonVariants({ size: 'sm' })}>
                <FilePlus />
                Submit research
              </Link>
            )
          }
        />
      );
    }

    return (
      <ProjectsTable
        projects={projects}
        person="supervisor"
        getDetailsPath={getResearcherResearchPath}
        isRefreshing={projectsQuery.isPlaceholderData}
      />
    );
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">My research</h1>
          <p className="text-sm text-muted-foreground">
            Follow the status of every proposal you submitted.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={projectsQuery.isFetching}
            onClick={() => void queryClient.invalidateQueries({ queryKey: projectKeys.lists() })}
          >
            {projectsQuery.isFetching ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
            Refresh
          </Button>
          <Link to={ROUTES.RESEARCHER_SUBMIT_RESEARCH} className={buttonVariants({ size: 'sm' })}>
            <FilePlus />
            Submit research
          </Link>
        </div>
      </div>

      <ProjectStatCards counts={counts} isPending={countsPending} />

      <Card className="gap-0 overflow-hidden py-0">
        <ProjectsFilters
          status={status}
          search={search}
          counts={counts}
          hasFilters={hasFilters}
          onStatusChange={(value) => update({ status: value ?? null })}
          onSearchChange={(value) => update({ search: value })}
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
