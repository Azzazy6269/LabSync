import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';
import type { NavItem } from '@/constants/navigation.constants';
import { getNavItemLabel } from '@/utils/navigation.utils';
import type { UserRole } from '@/types/auth.types';

interface SidebarNavItemProps {
  item: NavItem;
  role: UserRole;
  onNavigate?: () => void;
}

export function SidebarNavItem({ item, role, onNavigate }: SidebarNavItemProps) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.to}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          'relative flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring',
          isActive
            ? 'bg-accent text-accent-foreground'
            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
        )
      }
    >
      {({ isActive }) => (
        <>
          <span
            aria-hidden="true"
            className={cn(
              'absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-primary transition-opacity',
              isActive ? 'opacity-100' : 'opacity-0'
            )}
          />
          <Icon className="size-4 shrink-0" />
          <span className="truncate">{getNavItemLabel(item, role)}</span>
        </>
      )}
    </NavLink>
  );
}
