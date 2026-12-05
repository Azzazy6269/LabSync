import { FlaskConical, TriangleAlert } from 'lucide-react';
import { DashboardSection } from '@/components/dashboard/DashboardSection';
import {
  SupervisedResearchTable,
  SupervisedResearchTableSkeleton,
} from '@/components/dashboard/SupervisedResearchTable';
import { ListMessage } from '@/components/shared/ListMessage';
import { Button } from '@/components/ui/button';
import { useProjects } from '@/hooks/useProjects';
import { ROUTES } from '@/routes/paths';
import { getResearchErrorMessage } from '@/utils/projects.utils';

const SUPERVISED_RESEARCH_LIMIT = 5;

export function SupervisedResearchSection() {
  const { data, isPending, isError, error, refetch, isRefetching } = useProjects({
    page: 1,
    limit: SUPERVISED_RESEARCH_LIMIT,
  });

  const renderContent = () => {
    if (isPending) return <SupervisedResearchTableSkeleton rows={SUPERVISED_RESEARCH_LIMIT} />;

    if (isError) {
      return (
        <ListMessage
          icon={TriangleAlert}
          tone="danger"
          title="Could not load supervised research"
          description={getResearchErrorMessage(error)}
          action={
            <Button variant="outline" onClick={() => void refetch()} disabled={isRefetching}>
              Try again
            </Button>
          }
        />
      );
    }

    if (data.data.length === 0) {
      return (
        <ListMessage
          icon={FlaskConical}
          title="No supervised research yet"
          description="Research projects assigned to you will appear here."
        />
      );
    }

    return <SupervisedResearchTable projects={data.data} />;
  };

  return (
    <DashboardSection
      title="Supervised research"
      description="Recent research proposals assigned to your supervision."
      viewAllTo={ROUTES.SUPERVISOR_REVIEWS}
      viewAllLabel="Manage research"
    >
      {renderContent()}
    </DashboardSection>
  );
}