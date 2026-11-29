import { useLocation } from 'react-router-dom';
import { APP_NAME } from '@/constants/auth.constants';
import { findNavItemByPath, getNavItemLabel } from '@/utils/navigation.utils';
import type { UserRole } from '@/types/auth.types';

/** Shows the name of the current sidebar page. A <p> on purpose: pages own their <h1>. */
export function PageTitle({ role }: { role: UserRole }) {
  const { pathname } = useLocation();
  const item = findNavItemByPath(pathname, role);

  return (
    <p className="truncate text-base font-semibold tracking-tight">
      {item ? getNavItemLabel(item, role) : APP_NAME}
    </p>
  );
}
