import {
  NAV_SECTIONS,
  type NavItem,
  type NavSection,
} from '@/constants/navigation.constants';
import type { UserRole } from '@/types/auth.types';

export const getNavSectionsForRole = (role: UserRole): NavSection[] =>
  NAV_SECTIONS.map((section) => ({
    ...section,
    items: section.items.filter((item) => item.roles.includes(role)),
  })).filter((section) => section.items.length > 0);

export const getNavItemsForRole = (role: UserRole): NavItem[] =>
  getNavSectionsForRole(role).flatMap((section) => section.items);

export const getNavItemLabel = (item: NavItem, role: UserRole): string =>
  item.roleLabels?.[role] ?? item.label;

/** Finds the sidebar page that owns the current URL (longest matching path wins). */
export const findNavItemByPath = (pathname: string, role: UserRole): NavItem | undefined =>
  getNavItemsForRole(role)
    .filter((item) => pathname === item.to || pathname.startsWith(`${item.to}/`))
    .sort((a, b) => b.to.length - a.to.length)[0];
