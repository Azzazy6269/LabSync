import { SearchX, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface UsersEmptyStateProps {
  hasFilters: boolean;
  onClear: () => void;
}

export function UsersEmptyState({ hasFilters, onClear }: UsersEmptyStateProps) {
  const Icon = hasFilters ? SearchX : Users;

  return (
    <div className="flex flex-col items-center gap-4 px-6 py-16 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <Icon className="size-7" />
      </div>
      <div className="space-y-1">
        <p className="font-medium">{hasFilters ? 'No users match these filters' : 'No users yet'}</p>
        <p className="max-w-sm text-sm text-muted-foreground">
          {hasFilters
            ? 'Try a different search term, or remove a filter to see more people.'
            : 'New sign-up requests will appear here once people register.'}
        </p>
      </div>
      {hasFilters && (
        <Button variant="outline" size="sm" onClick={onClear}>
          Clear filters
        </Button>
      )}
    </div>
  );
}
