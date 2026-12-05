import { FlaskConical, TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DashboardSection } from '@/components/dashboard/DashboardSection';
import {
  RecentResearchTable,
  RecentResearchTableSkeleton,
} from '@/components/dashboard/RecentResearchTable';
import { ListMessage } from '@/components/shared/ListMessage';
import { useProjects } from '@/hooks/useProjects';
import { ROUTES } from '@/routes/paths';
import { getResearchErrorMessage } from '@/utils/projects.utils';

const RECENT_RESEARCH_LIMIT = 5;

/** The latest submitted research, with a link to the full research management page. */
export function RecentResearchSection() {
  const { data, isPending, isError, error, refetch, isRefetching } = useProjects({
    page: 1,
    limit: RECENT_RESEARCH_LIMIT,
  });

  const renderContent = () => {
    if (isPending) return <RecentResearchTableSkeleton rows={RECENT_RESEARCH_LIMIT} />;

    if (isError) {
      return (
        <ListMessage
          icon={TriangleAlert}
          tone="danger"
          title="Could not load research"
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
          title="No research yet"
          description="Submitted research proposals will appear here."
        />
      );
    }

    return <RecentResearchTable projects={data.data} />;
  };

  return (
    <DashboardSection
      title="Recent research"
      description="The latest research proposals submitted to the lab."
      viewAllTo={ROUTES.ADMIN_RESEARCH}
      viewAllLabel="Manage research"
    >
      {renderContent()}
    </DashboardSection>
  );
}