import { Navigate } from 'react-router-dom';
import { LifeBuoy, LoaderCircle, LogOut, RefreshCw, ShieldAlert } from 'lucide-react';
import { toast } from 'sonner';
import { SessionErrorScreen } from '@/components/auth/common/SessionErrorScreen';
import { SignOutDialog } from '@/components/auth/profile/SignOutDialog';
import { AccountSummaryCard } from '@/components/status/AccountSummaryCard';
import { StatusInfoList, type StatusInfoItem } from '@/components/status/StatusInfoList';
import { SuspendedIllustration } from '@/components/status/StatusIllustrations';
import { StatusLayout } from '@/components/status/StatusLayout';
import { StatusPageSkeleton } from '@/components/status/StatusPageSkeleton';
import { StatusScreen } from '@/components/status/StatusScreen';
import { Button } from '@/components/ui/button';
import { STATUS_META } from '@/constants/auth.constants';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/routes/paths';

const INFO_ITEMS: StatusInfoItem[] = [
  {
    icon: ShieldAlert,
    title: 'What this means',
    description: 'Your research and workspace pages are locked while the suspension is active.',
  },
  {
    icon: LifeBuoy,
    title: 'Who can help',
    description: 'Contact a lab administrator and give them the email shown above.',
  },
  {
    icon: RefreshCw,
    title: 'After access is restored',
    description: 'Use “Check again” below, or sign in once an administrator confirms.',
  },
];

export function SuspendedPage() {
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

  // Not suspended (anymore): nothing to show here.
  if (user.status !== 'SUSPENDED') return <Navigate to={ROUTES.DASHBOARD} replace />;

  const handleRecheck = async () => {
    const result = await refetch();
    if (result.data?.status === 'SUSPENDED') {
      toast.info('Your account is still suspended.');
    }
  };

  return (
    <StatusLayout>
      <StatusScreen
        illustration={<SuspendedIllustration />}
        title="Your account is suspended"
        description={STATUS_META.SUSPENDED.description}
        actions={
          <>
            <Button onClick={handleRecheck} disabled={isRefetching}>
              {isRefetching ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
              Check again
            </Button>
            <SignOutDialog>
              <Button variant="outline">
                <LogOut />
                Sign out
              </Button>
            </SignOutDialog>
          </>
        }
      >
        <div className="space-y-4">
          <AccountSummaryCard user={user} />
          <StatusInfoList items={INFO_ITEMS} />
        </div>
      </StatusScreen>
    </StatusLayout>
  );
}
