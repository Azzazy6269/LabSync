import { Button } from '@/components/ui/button';
import { ROLE_FILTER_OPTIONS } from '@/constants/users.constants';
import type { UserFilterRole } from '@/types/users.types';

interface RoleFilterChipsProps {
  value: UserFilterRole | undefined;
  onChange: (value: UserFilterRole | undefined) => void;
}

export function RoleFilterChips({ value, onChange }: RoleFilterChipsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by role">
      {ROLE_FILTER_OPTIONS.map((option) => {
        const selected = option.value === value;
        return (
          <Button
            key={option.label}
            type="button"
            size="sm"
            variant={selected ? 'default' : 'outline'}
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </Button>
        );
      })}
    </div>
  );
}
