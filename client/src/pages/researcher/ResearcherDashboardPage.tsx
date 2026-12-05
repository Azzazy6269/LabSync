import { AccountOverviewCard } from '@/components/dashboard/AccountOverviewCard';
import { MyResearchSection } from '@/components/dashboard/MyResearchSection';
import { RecentWorkspacesSection } from '@/components/dashboard/RecentWorkspacesSection';
import { ProjectStatCards } from '@/components/projects/ProjectStatCards';
import { useAuth } from '@/hooks/useAuth';
import { useProjectStatusCounts } from '@/hooks/useProjectStatusCounts';

export function ResearcherDashboardPage() {
  const { user, isPending: isAuthPending } = useAuth();
  const projectStats = useProjectStatusCounts();

  const firstName = user?.fullName.trim().split(/\s+/)[0];

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
        <p className="text-sm text-muted-foreground">
          {firstName ? `Welcome back, ${firstName}. ` : ''}Here is a summary of your research
          activity.
        </p>
      </header>

      <AccountOverviewCard user={user} isPending={isAuthPending} />

      <section aria-labelledby="researcher-projects-heading" className="space-y-3">
        <h2 id="researcher-projects-heading" className="text-sm font-medium text-muted-foreground">
          My research
        </h2>
        <ProjectStatCards
          counts={projectStats.counts}
          isPending={projectStats.isPending}
          audience="researcher"
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="min-w-0">
          <MyResearchSection />
        </div>
        <div className="min-w-0">
          <RecentWorkspacesSection />
        </div>
      </div>
    </div>
  );
}