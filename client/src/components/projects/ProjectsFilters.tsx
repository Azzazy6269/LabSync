import { FilterX } from 'lucide-react';
import { SearchInput } from '@/components/shared/SearchInput';
import { Button } from '@/components/ui/button';
import { PROJECT_STATUS_TABS } from '@/constants/projects.constants';
import type { ProjectCountKey } from '@/hooks/useProjectStatusCounts';
import { cn } from '@/lib/utils';
import type { ProjectStatus } from '@/types/projects.types';

interface ProjectsFiltersProps {
  status: ProjectStatus | undefined;
  search: string;
  counts: Partial<Record<ProjectCountKey, number>>;
  hasFilters: boolean;
  onStatusChange: (status: ProjectStatus | undefined) => void;
  onSearchChange: (term: string) => void;
  onClear: () => void;
}

/** Top of the research card: status tabs, then search. */
export function ProjectsFilters({
  status,
  search,
  counts,
  hasFilters,
  onStatusChange,
  onSearchChange,
  onClear,
}: ProjectsFiltersProps) {
  return (
    <>
      <div className="border-b">
        <div
          role="tablist"
          aria-label="Filter by status"
          className="flex gap-1 overflow-x-auto overflow-y-hidden px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PROJECT_STATUS_TABS.map((tab) => {
            const selected = tab.value === status;
            const count = counts[tab.value ?? 'total'];
            return (
              <button
                key={tab.label}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onStatusChange(tab.value)}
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

      <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={search}
          onChange={onSearchChange}
          placeholder="Search by title, field or description"
        />
        {hasFilters && (
          <Button type="button" variant="ghost" size="sm" className="self-start" onClick={onClear}>
            <FilterX />
            Clear filters
          </Button>
        )}
      </div>
    </>
  );
}
