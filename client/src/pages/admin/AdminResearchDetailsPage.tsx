import { Link, useParams } from 'react-router-dom';
import { LoaderCircle, RefreshCw, TriangleAlert } from 'lucide-react';
import { AdminReviewActions } from '@/components/projects/admin/AdminReviewActions';
import { AdminStatusNotice } from '@/components/projects/admin/AdminStatusNotice';
import { ProjectDetailsHeader } from '@/components/projects/details/ProjectDetailsHeader';
import { ProjectDetailsSkeleton } from '@/components/projects/details/ProjectDetailsSkeleton';
import { ProjectDetailsView } from '@/components/projects/details/ProjectDetailsView';
import { ListMessage } from '@/components/shared/ListMessage';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useProject } from '@/hooks/useProjects';
import { ROUTES } from '@/routes/paths';
import { getResearchErrorMessage } from '@/utils/projects.utils';

/** Admin view of one research, with the approve and reject actions. */
export function AdminResearchDetailsPage() {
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
                  to={ROUTES.ADMIN_RESEARCH}
                  className={buttonVariants({ variant: 'outline', size: 'sm' })}
                >
                  Back to all research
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
        backTo={ROUTES.ADMIN_RESEARCH}
        backLabel="Back to all research"
        isRefreshing={projectQuery.isFetching}
        onRefresh={() => void projectQuery.refetch()}
      />
      <ProjectDetailsView
        project={project}
        notice={<AdminStatusNotice project={project} />}
        actions={
          project.status === 'PENDING_ADMIN_APPROVAL' ? (
            <AdminReviewActions key={project.id} project={project} />
          ) : undefined
        }
      />
    </div>
  );
}
