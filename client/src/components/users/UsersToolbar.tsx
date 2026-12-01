import { FilterX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { UserFilterRole } from '@/types/users.types';
import { RoleFilterChips } from './RoleFilterChips';
import { UserSearchInput } from './UserSearchInput';

interface UsersToolbarProps {
  searchTerm: string;
  role: UserFilterRole | undefined;
  hasFilters: boolean;
  onSearchChange: (value: string) => void;
  onRoleChange: (value: UserFilterRole | undefined) => void;
  onClear: () => void;
}

export function UsersToolbar({
  searchTerm,
  role,
  hasFilters,
  onSearchChange,
  onRoleChange,
  onClear,
}: UsersToolbarProps) {
  return (
    <div className="flex flex-col gap-3 border-b p-4 lg:flex-row lg:items-center lg:justify-between">
      <UserSearchInput value={searchTerm} onChange={onSearchChange} />
      <div className="flex flex-wrap items-center gap-2">
        <RoleFilterChips value={role} onChange={onRoleChange} />
        {hasFilters && (
          <Button type="button" variant="ghost" size="sm" onClick={onClear}>
            <FilterX />
            Clear filters
          </Button>
        )}
      </div>
    </div>
  );
}
