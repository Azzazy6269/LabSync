import { ROLE_FILTER_OPTIONS } from '@/constants/users.constants';
import { cn } from '@/lib/utils';
import type { UserFilterRole } from '@/types/users.types';

interface RoleFilterChipsProps {
  value: UserFilterRole | undefined;
  onChange: (value: UserFilterRole | undefined) => void;
}

export function RoleFilterChips({ value, onChange }: RoleFilterChipsProps) {
  return (
    <div
      role="group"
      aria-label="Filter by role"
      className="inline-flex max-w-full overflow-x-auto overflow-y-hidden rounded-lg border bg-muted/40 p-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
