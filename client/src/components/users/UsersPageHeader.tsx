import { LoaderCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface UsersPageHeaderProps {
  onRefresh: () => void;
  isRefreshing: boolean;
}

export function UsersPageHeader({ onRefresh, isRefreshing }: UsersPageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">User management</h1>
        <p className="text-sm text-muted-foreground">
          Review sign-up requests, change roles and control who can access the lab workspace.
        </p>
      </div>
      <Button variant="outline" size="sm" onClick={onRefresh} disabled={isRefreshing}>
        {isRefreshing ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
        Refresh
      </Button>
    </div>
  );
}
