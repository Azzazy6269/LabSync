import { TriangleAlert, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DashboardSection } from '@/components/dashboard/DashboardSection';
import {
  RecentUsersTable,
  RecentUsersTableSkeleton,
} from '@/components/dashboard/RecentUsersTable';
import { ListMessage } from '@/components/shared/ListMessage';
import { getErrorMessage, useAuth } from '@/hooks/useAuth';
import { useUsers } from '@/hooks/useUsers';
import { ROUTES } from '@/routes/paths';

const RECENT_USERS_LIMIT = 5;

/** The latest accounts, with a link to the full users management page. */
export function RecentUsersSection() {
  const { user: currentUser } = useAuth();
  const { data, isPending, isError, error, refetch, isRefetching } = useUsers({
    page: 1,
    limit: RECENT_USERS_LIMIT,
  });

  const renderContent = () => {
    if (isPending) return <RecentUsersTableSkeleton rows={RECENT_USERS_LIMIT} />;

    if (isError) {
      return (
        <ListMessage
          icon={TriangleAlert}
          tone="danger"
          title="Could not load users"
          description={getErrorMessage(error)}
          action={
            <Button variant="outline" onClick={() => void refetch()} disabled={isRefetching}>
              Try again
            </Button>
          }
        />
      );
    }

    if (data.users.length === 0) {
      return (
        <ListMessage
          icon={Users}
          title="No users yet"
          description="Accounts will appear here as soon as people sign up."
        />
      );
    }

    return <RecentUsersTable users={data.users} currentUserId={currentUser?.id} />;
  };

  return (
    <DashboardSection
      title="Recent users"
      description="The latest accounts in the lab."
      viewAllTo={ROUTES.ADMIN_USERS}
      viewAllLabel="Manage users"
    >
      {renderContent()}
    </DashboardSection>
  );
}
