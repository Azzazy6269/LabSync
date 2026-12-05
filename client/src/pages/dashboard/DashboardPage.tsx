import { useAuth } from '@/hooks/useAuth';
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage';

/** One route for everyone: shows the dashboard that matches the signed-in role. */
export function DashboardPage() {
  const { user } = useAuth();

  if (user?.role === 'ADMIN') return <AdminDashboardPage />;
  if (user?.role === 'SUPERVISOR') return <div>Dashboard Page</div>;
  if (user?.role === 'RESEARCHER') return <div>Dashboard Page</div>;


}
