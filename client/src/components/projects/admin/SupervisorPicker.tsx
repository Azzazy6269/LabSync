import { useState } from 'react';
import { LoaderCircle, RefreshCw } from 'lucide-react';
import { AuthAlert } from '@/components/auth/common/AuthAlert';
import { SearchInput } from '@/components/shared/SearchInput';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Skeleton } from '@/components/ui/skeleton';
import { getErrorMessage } from '@/hooks/useAuth';
import { useUsers } from '@/hooks/useUsers';
import { cn } from '@/lib/utils';
import type { UserItem } from '@/types/users.types';
import { getInitials } from '@/utils/auth.utils';

const SUPERVISORS_LIMIT = 20;

interface SupervisorPickerProps {
  selected: UserItem | null;
  onSelect: (supervisor: UserItem) => void;
  disabled?: boolean;
}

/** Searchable list of approved supervisors. */
export function SupervisorPicker({ selected, onSelect, disabled = false }: SupervisorPickerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const supervisorsQuery = useUsers({
    role: 'SUPERVISOR',
    status: 'APPROVED',
    searchTerm: searchTerm || undefined,
    page: 1,
    limit: SUPERVISORS_LIMIT,
  });

  const supervisors = supervisorsQuery.data?.users ?? [];
  const total = supervisorsQuery.data?.count ?? 0;

  const renderList = () => {
    if (supervisorsQuery.isPending) {
      return (
        <div aria-busy="true" aria-label="Loading supervisors" className="space-y-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-14 rounded-lg" />
          ))}
        </div>
      );
    }

    if (supervisorsQuery.isError) {
      return (
        <AuthAlert
          tone="error"
          title="Couldn’t load the supervisors"
          action={
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={supervisorsQuery.isRefetching}
              onClick={() => void supervisorsQuery.refetch()}
            >
              {supervisorsQuery.isRefetching ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
              Try again
            </Button>
          }
        >
          {getErrorMessage(supervisorsQuery.error)}
        </AuthAlert>
      );
    }

    if (supervisors.length === 0) {
      return (
        <p className="rounded-lg border border-dashed px-3 py-8 text-center text-sm text-muted-foreground">
          {searchTerm ? 'No supervisor matches this search.' : 'There are no approved supervisors yet.'}
        </p>
      );
    }

    return (
      <RadioGroup
        aria-label="Supervisors"
        value={selected?.id ?? ''}
        onValueChange={(value) => {
          const next = supervisors.find((supervisor) => supervisor.id === value);
          if (next) onSelect(next);
        }}
        disabled={disabled}
        className={cn(
          'max-h-64 gap-2 overflow-y-auto p-0.5 transition-opacity',
          supervisorsQuery.isPlaceholderData && 'opacity-60'
        )}
      >
        {supervisors.map((supervisor) => (
          <label
            key={supervisor.id}
            htmlFor={`supervisor-${supervisor.id}`}
            className={cn(
              'flex cursor-pointer items-center gap-3 rounded-lg border p-2.5 transition-colors hover:bg-muted/50',
              selected?.id === supervisor.id && 'border-primary bg-primary/5'
            )}
          >
            <RadioGroupItem id={`supervisor-${supervisor.id}`} value={supervisor.id} />
            <Avatar>
              <AvatarFallback>{getInitials(supervisor.fullName)}</AvatarFallback>
            </Avatar>
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium">{supervisor.fullName}</span>
              <span dir="auto" className="block truncate text-xs text-muted-foreground">
                {supervisor.jobTitle}
              </span>
              <span className="block truncate text-xs text-muted-foreground">{supervisor.email}</span>
            </span>
          </label>
        ))}
      </RadioGroup>
    );
  };

  return (
    <div className="min-w-0 space-y-3">
      <SearchInput value={searchTerm} onChange={setSearchTerm} placeholder="Search by name or email" />
      {renderList()}
      {total > supervisors.length && (
        <p className="text-xs text-muted-foreground">
          Showing {supervisors.length} of {total} supervisors. Search to find others.
        </p>
      )}
      {selected && (
        <p className="truncate text-sm">
          <span className="text-muted-foreground">Selected: </span>
          <span className="font-medium">{selected.fullName}</span>
        </p>
      )}
    </div>
  );
}
