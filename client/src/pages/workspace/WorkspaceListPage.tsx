import { Link } from 'react-router-dom';
import { LoaderCircle, MessagesSquare, RefreshCw, TriangleAlert } from 'lucide-react';
import { ListMessage } from '@/components/shared/ListMessage';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { WorkspaceStatusBadge } from '@/components/workspace/WorkspaceStatusBadge';
import { useAuth } from '@/hooks/useAuth';
import { useProjects } from '@/hooks/useProjects';
import { getResearchErrorMessage } from '@/utils/projects.utils';
import { getWorkspacePath } from '@/utils/workspace.utils';

/** Sidebar entry for both roles: every research with an open workspace. */
export function WorkspaceListPage() {
  const { user } = useAuth();
  const isSupervisor = user?.role === 'SUPERVISOR';

  const inProgressQuery = useProjects({ status: 'IN_PROGRESS', limit: 100 });
  const finalReviewQuery = useProjects({ status: 'PENDING_FINAL_APPROVAL', limit: 100 });

  const isPending = inProgressQuery.isPending || finalReviewQuery.isPending;
  const error = inProgressQuery.error ?? finalReviewQuery.error;
  const isFetching = inProgressQuery.isFetching || finalReviewQuery.isFetching;

  const projects = [...(inProgressQuery.data?.data ?? []), ...(finalReviewQuery.data?.data ?? [])].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const refetch = () => {
    void inProgressQuery.refetch();
    void finalReviewQuery.refetch();
  };

  const renderList = () => {
    if (isPending) {
      return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-hidden="true">
          {[0, 1, 2].map((item) => (
            <div key={item} className="h-36 animate-pulse rounded-xl bg-muted" />
          ))}
        </div>
      );
    }

    if (error) {
      return (
        <Card className="py-0">
          <ListMessage
            icon={TriangleAlert}
            tone="danger"
            title="We couldn’t load your workspaces"
            description={getResearchErrorMessage(error)}
            action={
              <Button variant="outline" size="sm" disabled={isFetching} onClick={refetch}>
                {isFetching ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
                Try again
              </Button>
            }
          />
        </Card>
      );
    }

    if (projects.length === 0) {
      return (
        <Card className="py-0">
          <ListMessage
            icon={MessagesSquare}
            title="No open workspaces"
            description={
              isSupervisor
                ? 'A workspace opens once you acknowledge a research assignment.'
                : 'A workspace opens once your supervisor acknowledges your research.'
            }
          />
        </Card>
      );
    }

    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => {
          const other = isSupervisor ? project.author : project.supervisor;
          return (
            <Card key={project.id}>
              <CardContent className="flex h-full flex-col gap-4">
                <div className="space-y-2">
                  <WorkspaceStatusBadge status={project.status} />
                  <h2 className="line-clamp-2 font-medium">{project.title}</h2>
                  <p className="text-sm text-muted-foreground">{project.field}</p>
                </div>
                <div className="mt-auto flex items-end justify-between gap-3">
                  <div className="min-w-0 text-xs text-muted-foreground">
                    <p>{isSupervisor ? 'Researcher' : 'Supervisor'}</p>
                    <p className="truncate text-sm font-medium text-foreground">
                      {other?.fullName ?? 'Not assigned'}
                    </p>
                  </div>
                  {user && (
                    <Link
                      to={getWorkspacePath(user.role, project.id)}
                      className={buttonVariants({ size: 'sm' })}
                    >
                      <MessagesSquare />
                      Open
                    </Link>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    );
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">Workspaces</h1>
          <p className="text-sm text-muted-foreground">
            Chat and share papers for research that is in progress or waiting for the final approval.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="self-start sm:self-auto"
          disabled={isFetching}
          onClick={refetch}
        >
          {isFetching ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
          Refresh
        </Button>
      </div>

      {renderList()}
    </div>
  );
}
