import type { ReactNode } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { FullPageSkeleton } from '../components/auth/common/FullPageSkeleton';
import { SessionErrorScreen } from '../components/auth/common/SessionErrorScreen';
import { useAuth } from '../hooks/useAuth';
import { ROUTES } from './paths';

interface ProtectedRouteProps {
  children?: ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const location = useLocation();
  const { user, authStatus, refetch, isRefetching } = useAuth();

  if (authStatus === 'loading') {
    return <FullPageSkeleton />;
  }

  if (authStatus === 'unauthenticated') {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  if (authStatus === 'error' || !user) {
    return <SessionErrorScreen onRetry={() => void refetch()} isRetrying={isRefetching} />;
  }

  if (user.status === 'SUSPENDED') {
    return <Navigate to={ROUTES.SUSPENDED} replace />;
  }

  if (!user.isEmailVerified) {
    // Send them to the OTP page (not LOGIN): LOGIN sits inside PublicOnlyRoute.
    return (
      <Navigate
        to={`${ROUTES.VERIFY_OTP}?email=${encodeURIComponent(user.email)}`}
        replace
      />
    );
  }

  return children ? <>{children}</> : <Outlet />;
};
