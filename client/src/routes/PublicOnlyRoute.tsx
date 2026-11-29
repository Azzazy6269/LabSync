import type { ReactNode } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { FullPageSkeleton } from '../components/auth/common/FullPageSkeleton';
import { SessionErrorScreen } from '../components/auth/common/SessionErrorScreen';
import { useAuth } from '../hooks/useAuth';
import { getLocationState } from '../utils/auth.utils';
import { ROUTES } from './paths';

interface PublicOnlyRouteProps {
  children?: ReactNode;
}

export const PublicOnlyRoute = ({ children }: PublicOnlyRouteProps) => {
  const location = useLocation();
  const { user, authStatus, refetch, isRefetching } = useAuth();

  if (authStatus === 'loading') {
    return <FullPageSkeleton />;
  }

  if (authStatus === 'unauthenticated') {
    return children ? <>{children}</> : <Outlet />;
  }

  if (authStatus === 'error' || !user) {
    return <SessionErrorScreen onRetry={() => void refetch()} isRetrying={isRefetching} />;
  }

  if (user.status === 'SUSPENDED') {
    return <Navigate to={ROUTES.SUSPENDED} replace />;
  }

  // Signed in but not verified yet: the public pages (verify-otp, sign in) must stay reachable.
  // Redirecting to LOGIN from here would loop, because LOGIN is wrapped by this same guard.
  if (!user.isEmailVerified) {
    return children ? <>{children}</> : <Outlet />;
  }

  // Right after sign in, go back to the page the user originally asked for.
  const { from } = getLocationState(location.state);
  return <Navigate to={from ?? ROUTES.DASHBOARD} replace />;
};
