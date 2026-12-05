import { MessagesSquare, TriangleAlert } from 'lucide-react';
import { DashboardSection } from '@/components/dashboard/DashboardSection';
import {
  RecentWorkspacesTable,
  RecentWorkspacesTableSkeleton,
} from '@/components/dashboard/RecentWorkspacesTable';
import { ListMessage } from '@/components/shared/ListMessage';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { useProjects } from '@/hooks/useProjects';
import { ROUTES } from '@/routes/paths';
import { getResearchErrorMessage } from '@/utils/projects.utils';

const RECENT_WORKSPACES_LIMIT = 5;

export function RecentWorkspacesSection() {
  const { user } = useAuth();
  const isSupervisor = user?.role === 'SUPERVISOR';

  const inProgressQuery = useProjects({
    status: 'IN_PROGRESS',
    limit: RECENT_WORKSPACES_LIMIT,
  });
  const finalReviewQuery = useProjects({
    status: 'PENDING_FINAL_APPROVAL',
    limit: RECENT_WORKSPACES_LIMIT,
  });

  const isPending = inProgressQuery.isPending || finalReviewQuery.isPending;
  const error = inProgressQuery.error ?? finalReviewQuery.error;
  const isFetching = inProgressQuery.isFetching || finalReviewQuery.isFetching;

  const workspaces = [
    ...(inProgressQuery.data?.data ?? []),
    ...(finalReviewQuery.data?.data ?? []),
  ]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, RECENT_WORKSPACES_LIMIT);

  const refetch = () => {
    void inProgressQuery.refetch();
    void finalReviewQuery.refetch();
  };

  const renderContent = () => {
    if (isPending) return <RecentWorkspacesTableSkeleton rows={RECENT_WORKSPACES_LIMIT} />;

    if (error) {
      return (
        <ListMessage
          icon={TriangleAlert}
          tone="danger"
          title="Could not load workspaces"
          description={getResearchErrorMessage(error)}
          action={
            <Button variant="outline" onClick={refetch} disabled={isFetching}>
              Try again
            </Button>
          }
        />
      );
    }

    if (workspaces.length === 0) {
      return (
        <ListMessage
          icon={MessagesSquare}
          title="No open workspaces"
          description={
            isSupervisor
              ? 'A workspace opens once you acknowledge a research assignment.'
              : 'A workspace opens once your supervisor acknowledges your research.'
          }
        />
      );
    }

    return <RecentWorkspacesTable projects={workspaces} role={user?.role ?? 'RESEARCHER'} />;
  };

  return (
    <DashboardSection
      title="Active workspaces"
      description={
        isSupervisor
          ? 'Open discussions and paper reviews with your researchers.'
          : 'Open discussions and paper reviews with your supervisor.'
      }
      viewAllTo={isSupervisor?ROUTES.SUPERVISOR_WORKSPACES:ROUTES.RESEARCHER_WORKSPACES}
      viewAllLabel="All workspaces"
    >
      {renderContent()}
    </DashboardSection>
  );
}