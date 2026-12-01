import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { STATUS_TABS } from '@/constants/users.constants';
import type { UserCountKey } from '@/hooks/useUserStatusCounts';
import type { AccountStatus } from '@/types/users.types';

interface UserStatusTabsProps {
  value: AccountStatus | undefined;
  counts: Partial<Record<UserCountKey, number>>;
  onChange: (value: AccountStatus | undefined) => void;
}

const ALL = 'ALL';

export function UserStatusTabs({ value, counts, onChange }: UserStatusTabsProps) {
  return (
    <div className="overflow-x-auto">
      <Tabs
        value={value ?? ALL}
        onValueChange={(next) => onChange(next === ALL ? undefined : (next as AccountStatus))}
      >
        <TabsList className="w-max">
          {STATUS_TABS.map((tab) => {
            const count = counts[tab.value ?? 'total'];
            return (
              <TabsTrigger key={tab.label} value={tab.value ?? ALL} className="gap-2">
                {tab.label}
                {count !== undefined && (
                  <span className="rounded-full bg-muted px-1.5 text-xs tabular-nums text-muted-foreground">
                    {count}
                  </span>
                )}
              </TabsTrigger>
            );
          })}
        </TabsList>
      </Tabs>
    </div>
  );
}
