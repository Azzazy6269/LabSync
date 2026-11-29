import { Link } from 'react-router-dom';
import { buttonVariants } from '@/components/ui/button';
import { ROLE_META } from '@/constants/auth.constants';
import type { UserRole } from '@/types/auth.types';
import { getNavItemLabel, getNavItemsForRole } from '@/utils/navigation.utils';

/** Links to every sidebar page the given role can open. */
export function AccessiblePages({ role }: { role: UserRole }) {
  const items = getNavItemsForRole(role);

  return (
    <div className="space-y-3">
      <p className="text-center text-sm font-medium">
        Pages you can open as {ROLE_META[role].label}
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              to={item.to}
              className={buttonVariants({ variant: 'outline', size: 'sm' })}
            >
              <Icon />
              {getNavItemLabel(item, role)}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
