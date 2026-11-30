import { Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, KeyRound, LayoutDashboard, UserCog } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SessionErrorScreen } from '@/components/auth/common/SessionErrorScreen';
import { AccessiblePages } from '@/components/status/AccessiblePages';
import { AccountSummaryCard } from '@/components/status/AccountSummaryCard';
import { StatusInfoList, type StatusInfoItem } from '@/components/status/StatusInfoList';
import { UnauthorizedIllustration } from '@/components/status/StatusIllustrations';
import { StatusLayout } from '@/components/status/StatusLayout';
import { StatusPageSkeleton } from '@/components/status/StatusPageSkeleton';
import { StatusScreen } from '@/components/status/StatusScreen';
import { Button, buttonVariants } from '@/components/ui/button';
import { ROLE_META } from '@/constants/auth.constants';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/routes/paths';

const INFO_ITEMS: StatusInfoItem[] = [
  {
    icon: KeyRound,
    title: 'Access depends on your role',
    description: 'Each role in the lab sees a different set of pages.',
  },
  {
    icon: UserCog,
    title: 'Need this page?',
    description: 'Ask a lab administrator to review the role on your account.',
  },
];

export function UnauthorizedPage() {
  const navigate = useNavigate();
  const { user, authStatus, refetch, isRefetching } = useAuth();

  if (authStatus === 'loading') {
    return (
      <StatusLayout>
        <StatusPageSkeleton />
      </StatusLayout>
    );
  }

  if (authStatus === 'unauthenticated') return <Navigate to={ROUTES.LOGIN} replace />;

  if (authStatus === 'error' || !user) {
    return <SessionErrorScreen onRetry={() => void refetch()} isRetrying={isRefetching} />;
  }

  return (
    <StatusLayout>
      <StatusScreen
        illustration={<UnauthorizedIllustration />}
        title="You don’t have access to this page"
        description={`Your ${ROLE_META[user.role].label.toLowerCase()} account doesn’t include permission to open it.`}
        actions={
          <>
            <Link to={ROUTES.DASHBOARD} className={buttonVariants()}>
              <LayoutDashboard />
              Go to dashboard
            </Link>
            <Button variant="outline" onClick={() => navigate(-1)}>
              <ArrowLeft />
              Go back
            </Button>
          </>
        }
      >
        <div className="space-y-6">
          <AccountSummaryCard user={user} />
          <AccessiblePages role={user.role} />
          <StatusInfoList items={INFO_ITEMS} />
        </div>
      </StatusScreen>
    </StatusLayout>
  );
}
