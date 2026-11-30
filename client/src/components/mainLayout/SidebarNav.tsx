import { getNavSectionsForRole } from '@/utils/navigation.utils';
import type { UserRole } from '@/types/auth.types';
import { SidebarNavItem } from './SidebarNavItem';

interface SidebarNavProps {
  role: UserRole;
  onNavigate?: () => void;
}

export function SidebarNav({ role, onNavigate }: SidebarNavProps) {
  const sections = getNavSectionsForRole(role);

  return (
    <nav aria-label="Main navigation" className="space-y-6 px-3 py-4">
      {sections.map((section) => (
        <div key={section.id} className="space-y-1">
          <p className="px-3 pb-1 text-xs font-medium text-muted-foreground">{section.label}</p>
          {section.items.map((item) => (
            <SidebarNavItem key={item.id} item={item} role={role} onNavigate={onNavigate} />
          ))}
        </div>
      ))}
    </nav>
  );
}
