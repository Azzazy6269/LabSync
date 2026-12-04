import { FilterX } from 'lucide-react';
import { SearchInput } from '@/components/shared/SearchInput';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PROJECT_STATUS_TABS, SCIENTIFIC_FIELD_SUGGESTIONS } from '@/constants/projects.constants';
import type { ProjectCountKey } from '@/hooks/useProjectStatusCounts';
import { cn } from '@/lib/utils';
import type { ProjectStatus } from '@/types/projects.types';

interface ProjectsFiltersProps {
  status: ProjectStatus | undefined;
  search: string;
  counts: Partial<Record<ProjectCountKey, number>>;
  /** Limits the status tabs. "All research" always stays. */
  statuses?: ProjectStatus[];
  hasFilters: boolean;
  onStatusChange: (status: ProjectStatus | undefined) => void;
  onSearchChange: (term: string) => void;
  onClear: () => void;
  field?: string;
  /** Pass it to show the scientific field filter. */
  onFieldChange?: (field: string | undefined) => void;
}

/** Top of the research card: status tabs, then search and the optional field filter. */
export function ProjectsFilters({
  status,
  search,
  counts,
  statuses,
  hasFilters,
  onStatusChange,
  onSearchChange,
  onClear,
  field,
  onFieldChange,
}: ProjectsFiltersProps) {
  const tabs = statuses
    ? PROJECT_STATUS_TABS.filter((tab) => !tab.value || statuses.includes(tab.value))
    : PROJECT_STATUS_TABS;

  return (
    <>
      <div className="border-b">
        <div
          role="tablist"
          aria-label="Filter by status"
          className="flex gap-1 overflow-x-auto overflow-y-hidden px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {tabs.map((tab) => {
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
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <SearchInput
            value={search}
            onChange={onSearchChange}
            placeholder="Search by title, field or description"
          />
          {onFieldChange && <FieldFilter value={field ?? ''} onChange={onFieldChange} />}
        </div>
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

const ALL_FIELDS = 'all';

function FieldFilter({
  value,
  onChange,
}: {
  value: string;
  onChange: (field: string | undefined) => void;
}) {
  // A field typed in the URL stays selectable even if it is not a suggestion.
  const fields =
    value && !SCIENTIFIC_FIELD_SUGGESTIONS.includes(value)
      ? [value, ...SCIENTIFIC_FIELD_SUGGESTIONS]
      : SCIENTIFIC_FIELD_SUGGESTIONS;
  const items = [
    { value: ALL_FIELDS, label: 'All fields' },
    ...fields.map((name) => ({ value: name, label: name })),
  ];

  return (
    <Select
      items={items}
      value={value || ALL_FIELDS}
      onValueChange={(next) => onChange(!next || next === ALL_FIELDS ? undefined : String(next))}
    >
      <SelectTrigger className="w-full sm:w-52" aria-label="Filter by scientific field">
        <SelectValue />
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false}>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
