import { FlaskConical, TriangleAlert } from 'lucide-react';
import { DashboardSection } from '@/components/dashboard/DashboardSection';
import {
  MyResearchTable,
  MyResearchTableSkeleton,
} from '@/components/dashboard/MyResearchTable';
import { ListMessage } from '@/components/shared/ListMessage';
import { Button } from '@/components/ui/button';
import { useProjects } from '@/hooks/useProjects';
import { ROUTES } from '@/routes/paths';
import { getResearchErrorMessage } from '@/utils/projects.utils';

const MY_RESEARCH_LIMIT = 5;

export function MyResearchSection() {
  const { data, isPending, isError, error, refetch, isRefetching } = useProjects({
    page: 1,
    limit: MY_RESEARCH_LIMIT,
  });

  const renderContent = () => {
    if (isPending) return <MyResearchTableSkeleton rows={MY_RESEARCH_LIMIT} />;

    if (isError) {
      return (
        <ListMessage
          icon={TriangleAlert}
          tone="danger"
          title="Could not load your research"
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
          title="No research proposals yet"
          description="Submit your first research proposal to get started."
        />
      );
    }

    return <MyResearchTable projects={data.data} />;
  };

  return (
    <DashboardSection
      title="My research"
      description="Your latest submitted research proposals and their status."
      viewAllTo={ROUTES.RESEARCHER_RESEARCH}
      viewAllLabel="Manage research"
    >
      {renderContent()}
    </DashboardSection>
  );
}