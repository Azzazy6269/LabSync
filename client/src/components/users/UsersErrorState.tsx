import { LoaderCircle, RefreshCw, TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface UsersErrorStateProps {
  message: string;
  onRetry: () => void;
  isRetrying: boolean;
}

export function UsersErrorState({ message, onRetry, isRetrying }: UsersErrorStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 px-6 py-16 text-center" role="alert">
      <div className="flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <TriangleAlert className="size-7" />
      </div>
      <div className="space-y-1">
        <p className="font-medium">We couldn’t load the users</p>
        <p className="max-w-sm text-sm text-muted-foreground">{message}</p>
      </div>
      <Button variant="outline" size="sm" onClick={onRetry} disabled={isRetrying}>
        {isRetrying ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
        Try again
      </Button>
    </div>
  );
}
