import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, LoaderCircle, RefreshCw, TriangleAlert } from 'lucide-react';
import { ListMessage } from '@/components/shared/ListMessage';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FinalPaperPanel } from '@/components/workspace/FinalPaperPanel';
import { SharedDraftsCard } from '@/components/workspace/SharedDraftsCard';
import { WorkspaceChat } from '@/components/workspace/WorkspaceChat';
import { WorkspaceStatusBadge } from '@/components/workspace/WorkspaceStatusBadge';
import { useAuth } from '@/hooks/useAuth';
import { useWorkspaceOverview } from '@/hooks/useWorkspace';
import { useWorkspaceSocket } from '@/hooks/useWorkspaceSocket';
import { getResearcherWorkspacePath, getSupervisorResearchPath } from '@/routes/paths';
import type { WorkspaceParticipant } from '@/types/workspace.types';
import { getInitials } from '@/utils/auth.utils';
import { getResearchErrorMessage } from '@/utils/projects.utils';
import { getWorkspaceListPath, isWorkspaceActive } from '@/utils/workspace.utils';

function Participant({ label, person }: { label: string; person: WorkspaceParticipant | null }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium">
        {person ? getInitials(person.fullName) : '?'}
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-medium">{person ? person.fullName : 'Not assigned'}</p>
        <p className="truncate text-xs text-muted-foreground">
          {label}
          {person ? ` · ${person.jobTitle}` : ''}
        </p>
      </div>
    </div>
  );
}

function WorkspaceSkeleton() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-6" aria-hidden="true">
      <div className="h-16 w-1/2 animate-pulse rounded-lg bg-muted" />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="h-[28rem] animate-pulse rounded-xl bg-muted" />
        <div className="space-y-4">
          <div className="h-48 animate-pulse rounded-xl bg-muted" />
          <div className="h-32 animate-pulse rounded-xl bg-muted" />
        </div>
      </div>
    </div>
  );
}

/** Shared by the researcher and the supervisor of one research: chat, final paper and drafts. */
export function WorkspacePage() {
  const { projectId } = useParams<{ projectId: string }>();
  const { user } = useAuth();
  const overviewQuery = useWorkspaceOverview(projectId);
  const { status: socketStatus, errorMessage: socketError, typingNames, sendTyping } = useWorkspaceSocket(projectId);

  const overview = overviewQuery.data;
  const isSupervisor = user?.role === 'SUPERVISOR';
  const listPath = user ? getWorkspaceListPath(user.role) : '/';

  if (overviewQuery.isPending) return <WorkspaceSkeleton />;

  // A failed background refresh keeps showing the data we already have.
  if (!overview || !user || !projectId) {
    return (
      <div className="mx-auto w-full max-w-2xl">
        <Card className="py-0">
          <ListMessage
            icon={TriangleAlert}
            tone="danger"
            title="We couldn’t open this workspace"
            description={getResearchErrorMessage(overviewQuery.error)}
            action={
              <div className="flex gap-2">
                <Link to={listPath} className={buttonVariants({ variant: 'outline', size: 'sm' })}>
                  Back to workspaces
                </Link>
                <Button
                  size="sm"
                  disabled={overviewQuery.isRefetching}
                  onClick={() => void overviewQuery.refetch()}
                >
                  {overviewQuery.isRefetching ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
                  Try again
                </Button>
              </div>
            }
          />
        </Card>
      </div>
    );
  }

  const { project, researcher, supervisor, latestFinalPaper } = overview;
  const detailsPath = isSupervisor
    ? getSupervisorResearchPath(project.id)
    : getResearcherWorkspacePath(project.id);

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <div className="space-y-4">
        <Link
          to={listPath}
          className={buttonVariants({ variant: 'ghost', size: 'sm', className: '-ml-2' })}
        >
          <ArrowLeft />
          Back to workspaces
        </Link>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight">{project.title}</h1>
              <WorkspaceStatusBadge status={project.status} />
            </div>
            <p className="text-sm text-muted-foreground">{project.field}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={overviewQuery.isFetching}
              onClick={() => void overviewQuery.refetch()}
            >
              {overviewQuery.isFetching ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
              Refresh
            </Button>
            <Link to={detailsPath} className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              Research details
            </Link>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="h-[70dvh] min-h-[28rem] lg:h-[calc(100dvh-14rem)]">
          <WorkspaceChat
            projectId={project.id}
            currentUserId={user.id}
            canWrite={isWorkspaceActive(project.status)}
            socketStatus={socketStatus}
            socketError={socketError}
            typingNames={typingNames}
            onTyping={sendTyping}
          />
        </div>

        <div className="space-y-4">
          <FinalPaperPanel
            projectId={project.id}
            status={project.status}
            role={user.role}
            latestFinalPaper={latestFinalPaper}
          />

          <SharedDraftsCard projectId={project.id} />

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">People</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Participant label="Researcher" person={researcher} />
              <Participant label="Supervisor" person={supervisor} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
