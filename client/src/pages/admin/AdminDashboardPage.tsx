import { DashboardStatCards } from '@/components/dashboard/DashboardStatCards';
import { RecentResearchSection } from '@/components/dashboard/RecentResearchSection';
import { RecentUsersSection } from '@/components/dashboard/RecentUsersSection';
import { useAuth } from '@/hooks/useAuth';
import { useProjectStatusCounts } from '@/hooks/useProjectStatusCounts';
import { useUserStatusCounts } from '@/hooks/useUserStatusCounts';

export function AdminDashboardPage() {
  const { user } = useAuth();
  const userStats = useUserStatusCounts();
  const projectStats = useProjectStatusCounts();

  const firstName = user?.fullName.trim().split(/\s+/)[0];

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
        <p className="text-sm text-muted-foreground">
          {firstName ? `Welcome back, ${firstName}. ` : ''}Here is what is happening in the lab.
        </p>
      </header>

      <section aria-labelledby="dashboard-stats-heading" className="space-y-3">
        <h2 id="dashboard-stats-heading" className="sr-only">
          Key metrics
        </h2>
        <DashboardStatCards
          userCounts={userStats.counts}
          isUsersPending={userStats.isPending}
          projectCounts={projectStats.counts}
          isProjectsPending={projectStats.isPending}
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="min-w-0">
          <RecentUsersSection />
        </div>
        <div className="min-w-0">
          <RecentResearchSection />
        </div>
      </div>
    </div>
  );
}