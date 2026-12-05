import { Link, useParams } from 'react-router-dom';
import { LoaderCircle, RefreshCw, TriangleAlert } from 'lucide-react';
import { ProjectDetailsHeader } from '@/components/projects/details/ProjectDetailsHeader';
import { ProjectDetailsSkeleton } from '@/components/projects/details/ProjectDetailsSkeleton';
import { ProjectDetailsView } from '@/components/projects/details/ProjectDetailsView';
import { ResearcherStatusNotice } from '@/components/projects/details/ResearcherStatusNotice';
import { ListMessage } from '@/components/shared/ListMessage';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { OpenWorkspaceButton } from '@/components/workspace/OpenWorkspaceButton';
import { useProject } from '@/hooks/useProjects';
import { ROUTES } from '@/routes/paths';
import { getResearchErrorMessage } from '@/utils/projects.utils';
import { isWorkspaceActive } from '@/utils/workspace.utils';

/** Researcher view of one research. The API blocks research that belongs to someone else. */
export function ProjectDetailsPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const projectQuery = useProject(projectId);
  const project = projectQuery.data;

  if (projectQuery.isPending) {
    return (
      <div className="mx-auto w-full max-w-6xl">
        <ProjectDetailsSkeleton />
      </div>
    );
  }

  // A failed background refresh keeps showing the data we already have.
  if (!project) {
    return (
      <div className="mx-auto w-full max-w-2xl">
        <Card className="py-0">
          <ListMessage
            icon={TriangleAlert}
            tone="danger"
            title="We couldn’t load this research"
            description={getResearchErrorMessage(projectQuery.error)}
            action={
              <div className="flex gap-2">
                <Link
                  to={ROUTES.RESEARCHER_RESEARCH}
                  className={buttonVariants({ variant: 'outline', size: 'sm' })}
                >
                  Back to my research
                </Link>
                <Button
                  size="sm"
                  disabled={projectQuery.isRefetching}
                  onClick={() => void projectQuery.refetch()}
                >
                  {projectQuery.isRefetching ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
                  Try again
                </Button>
              </div>
            }
          />
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <ProjectDetailsHeader
        project={project}
        backTo={ROUTES.RESEARCHER_RESEARCH}
        backLabel="Back to my research"
        isRefreshing={projectQuery.isFetching}
        onRefresh={() => void projectQuery.refetch()}
      />
      <ProjectDetailsView
        project={project}
        notice={<ResearcherStatusNotice project={project} />}
        actions={
          isWorkspaceActive(project.status) ? (
            <OpenWorkspaceButton projectId={project.id} status={project.status} role="RESEARCHER" />
          ) : undefined
        }
      />
    </div>
  );
}
