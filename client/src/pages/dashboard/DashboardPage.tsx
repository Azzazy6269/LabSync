import { useAuth } from '@/hooks/useAuth';
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage';
import { SupervisorDashboardPage } from '../supervisor/SupervisorDashboardPage';
import { ResearcherDashboardPage } from '../researcher/ResearcherDashboardPage';
/** One route for everyone: shows the dashboard that matches the signed-in role. */
export function DashboardPage() {
  const { user } = useAuth();

  if (user?.role === 'ADMIN') return <AdminDashboardPage />;
  if (user?.role === 'SUPERVISOR') return <SupervisorDashboardPage />;
  if (user?.role === 'RESEARCHER') return <ResearcherDashboardPage />;


}
