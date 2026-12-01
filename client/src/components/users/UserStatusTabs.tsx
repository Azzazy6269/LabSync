import { STATUS_TABS } from '@/constants/users.constants';
import type { UserCountKey } from '@/hooks/useUserStatusCounts';
import { cn } from '@/lib/utils';
import type { AccountStatus } from '@/types/users.types';

interface UserStatusTabsProps {
  value: AccountStatus | undefined;
  counts: Partial<Record<UserCountKey, number>>;
  onChange: (value: AccountStatus | undefined) => void;
}

export function UserStatusTabs({ value, counts, onChange }: UserStatusTabsProps) {
  return (
    <div className="border-b">
      <div
        role="tablist"
        aria-label="Filter by status"
        className="flex gap-1 overflow-x-auto overflow-y-hidden px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
