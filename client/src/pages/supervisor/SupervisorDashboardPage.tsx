import { DashboardSection } from '@/components/dashboard/DashboardSection';
import { RecentWorkspacesSection } from '@/components/dashboard/RecentWorkspacesSection';
import { SupervisedResearchSection } from '@/components/dashboard/SupervisedResearchSection';
import { SupervisorAccountCard } from '@/components/dashboard/SupervisorAccountCard';
import { ProjectStatCards } from '@/components/projects/ProjectStatCards';
import { useAuth } from '@/hooks/useAuth';
import { useProjectStatusCounts } from '@/hooks/useProjectStatusCounts';

export function SupervisorDashboardPage() {
  const { user, isPending: isAuthPending } = useAuth();
  const projectStats = useProjectStatusCounts();

  const firstName = user?.fullName.trim().split(/\s+/)[0];

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
        <p className="text-sm text-muted-foreground">
          {firstName ? `Welcome back, ${firstName}. ` : ''}Here is a summary of your supervision
          activity.
        </p>
      </header>

      <SupervisorAccountCard user={user} isPending={isAuthPending} />

      <section aria-labelledby="supervisor-research-heading" className="space-y-3">
        <h2 id="supervisor-research-heading" className="text-sm font-medium text-muted-foreground">
          Supervised research
        </h2>
        <ProjectStatCards
          counts={projectStats.counts}
          isPending={projectStats.isPending}
          audience="supervisor"
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="min-w-0">
          <SupervisedResearchSection />
        </div>
        <div className="min-w-0">
          <RecentWorkspacesSection />
        </div>
      </div>
    </div>
  );
}