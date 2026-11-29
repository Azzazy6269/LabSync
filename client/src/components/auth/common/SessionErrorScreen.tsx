import { LoaderCircle, LogOut, RefreshCw, TriangleAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/routes/paths';
import { useLogout } from '@/hooks/useAuth';

interface SessionErrorScreenProps {
  onRetry: () => void;
  isRetrying: boolean;
}

export function SessionErrorScreen({ onRetry, isRetrying }: SessionErrorScreenProps) {
  const navigate = useNavigate();
  const logout = useLogout();

  const handleSignOut = () => {
    logout();
    navigate(ROUTES.LOGIN, { replace: true });
  };

  return (
    <div className="flex min-h-svh items-center justify-center bg-muted/30 p-6">
      <div className="w-full max-w-md space-y-6 rounded-xl border bg-card p-8 text-center shadow-sm">
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400">
          <TriangleAlert className="size-6" />
        </div>
        <div className="space-y-1.5">
          <h1 className="text-xl font-semibold tracking-tight">We couldn’t load your account</h1>
          <p className="text-sm text-muted-foreground">
            Your session may have expired, or the server is unreachable. Try again, or sign out
            and sign back in.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Button onClick={onRetry} disabled={isRetrying}>
            {isRetrying ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
            Try again
          </Button>
          <Button variant="outline" onClick={handleSignOut}>
            <LogOut />
            Sign out
          </Button>
        </div>
      </div>
    </div>
  );
}
