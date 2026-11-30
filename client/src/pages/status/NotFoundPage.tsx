import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, LayoutDashboard, LogIn } from 'lucide-react';
import { AccessiblePages } from '@/components/status/AccessiblePages';
import { RequestedPath } from '@/components/status/RequestedPath';
import { NotFoundIllustration } from '@/components/status/StatusIllustrations';
import { StatusLayout } from '@/components/status/StatusLayout';
import { StatusPageSkeleton } from '@/components/status/StatusPageSkeleton';
import { StatusScreen } from '@/components/status/StatusScreen';
import { Button, buttonVariants } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/routes/paths';

export function NotFoundPage() {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const { user, authStatus } = useAuth();

  if (authStatus === 'loading') {
    return (
      <StatusLayout>
        <StatusPageSkeleton />
      </StatusLayout>
    );
  }

  const signedInUser = authStatus === 'authenticated' ? user : null;
  const HomeIcon = signedInUser ? LayoutDashboard : LogIn;

  return (
    <StatusLayout>
      <StatusScreen
        illustration={<NotFoundIllustration />}
        title="Page not found"
        description="Error 404. The page you’re looking for doesn’t exist, or it was moved somewhere else."
        actions={
          <>
            <Link
              to={signedInUser ? ROUTES.DASHBOARD : ROUTES.LOGIN}
              className={buttonVariants()}
            >
              <HomeIcon />
              {signedInUser ? 'Go to dashboard' : 'Go to sign in'}
            </Link>
            <Button variant="outline" onClick={() => navigate(-1)}>
              <ArrowLeft />
              Go back
            </Button>
          </>
        }
      >
        <div className="space-y-6">
          <RequestedPath path={`${pathname}${search}`} />
          {signedInUser && <AccessiblePages role={signedInUser.role} />}
        </div>
      </StatusScreen>
    </StatusLayout>
  );
}
