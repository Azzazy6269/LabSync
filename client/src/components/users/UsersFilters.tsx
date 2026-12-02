import { useEffect, useRef, useState } from 'react';
import { FilterX, Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ROLE_FILTER_OPTIONS, STATUS_TABS } from '@/constants/users.constants';
import type { UserCountKey } from '@/hooks/useUserStatusCounts';
import { cn } from '@/lib/utils';
import type { AccountStatus, UserFilterRole } from '@/types/users.types';

interface UsersFiltersProps {
  status: AccountStatus | undefined;
  role: UserFilterRole | undefined;
  /** The committed search term (from the URL). */
  searchTerm: string;
  counts: Partial<Record<UserCountKey, number>>;
  hasFilters: boolean;
  onStatusChange: (status: AccountStatus | undefined) => void;
  onRoleChange: (role: UserFilterRole | undefined) => void;
  onSearchChange: (term: string) => void;
  onClear: () => void;
}

/** Two bands for the top of the users card: status tabs, then search and role filter. */
export function UsersFilters({
  status,
  role,
  searchTerm,
  counts,
  hasFilters,
  onStatusChange,
  onRoleChange,
  onSearchChange,
  onClear,
}: UsersFiltersProps) {
  return (
    <>
      <StatusTabs value={status} counts={counts} onChange={onStatusChange} />

      <div className="flex flex-col gap-3 border-b p-4 lg:flex-row lg:items-center lg:justify-between">
        <SearchInput value={searchTerm} onChange={onSearchChange} />
        <div className="flex flex-wrap items-center gap-2">
          <RoleSegments value={role} onChange={onRoleChange} />
          {hasFilters && (
            <Button type="button" variant="ghost" size="sm" onClick={onClear}>
              <FilterX />
              Clear filters
            </Button>
          )}
        </div>
      </div>
    </>
  );
}

const HIDE_SCROLLBAR = '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden';

function StatusTabs({
  value,
  counts,
  onChange,
}: {
  value: AccountStatus | undefined;
  counts: Partial<Record<UserCountKey, number>>;
  onChange: (status: AccountStatus | undefined) => void;
}) {
  return (
    <div className="border-b">
      <div
        role="tablist"
        aria-label="Filter by status"
        className={cn('flex gap-1 overflow-x-auto overflow-y-hidden px-3', HIDE_SCROLLBAR)}
      >
        {STATUS_TABS.map((tab) => {
          const selected = tab.value === value;
          const count = counts[tab.value ?? 'total'];
          return (
            <button
              key={tab.label}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onChange(tab.value)}
              className={cn(
                'flex shrink-0 items-center gap-2 border-b-2 px-3 py-3 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
                selected
                  ? 'border-primary text-foreground'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              )}
            >
              {tab.label}
              {count !== undefined && (
                <span
                  className={cn(
                    'rounded-full px-1.5 text-xs tabular-nums',
                    selected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                  )}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Waits until the user stops typing before it updates the list. The API searches name and email only. */
function SearchInput({
  value,
  onChange,
  delay = 400,
}: {
  value: string;
  onChange: (term: string) => void;
  delay?: number;
}) {
  const [text, setText] = useState(value);
  const timer = useRef<number | undefined>(undefined);

  // Follow outside changes, e.g. "Clear filters".
  useEffect(() => {
    window.clearTimeout(timer.current);
    setText((current) => (current.trim() === value ? current : value));
  }, [value]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleChange = (next: string) => {
    setText(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => onChange(next.trim()), delay);
  };

  const handleClear = () => {
    window.clearTimeout(timer.current);
    setText('');
    onChange('');
  };

  return (
    <div className="relative w-full lg:max-w-sm">
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="text"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        value={text}
        onChange={(event) => handleChange(event.target.value)}
        placeholder="Search by name or email"
        aria-label="Search users by name or email"
        className="pl-9 pr-9"
      />
      {text && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-1 top-1/2 size-7 -translate-y-1/2 text-muted-foreground"
          onClick={handleClear}
          aria-label="Clear search"
        >
          <X className="size-4" />
        </Button>
      )}
    </div>
  );
}

function RoleSegments({
  value,
  onChange,
}: {
  value: UserFilterRole | undefined;
  onChange: (role: UserFilterRole | undefined) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Filter by role"
      className={cn(
        'inline-flex max-w-full overflow-x-auto overflow-y-hidden rounded-lg border bg-muted/40 p-0.5',
        HIDE_SCROLLBAR
      )}
    >
      {ROLE_FILTER_OPTIONS.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.label}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={cn(
              'shrink-0 rounded-md px-3 py-1.5 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring',
              selected
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
