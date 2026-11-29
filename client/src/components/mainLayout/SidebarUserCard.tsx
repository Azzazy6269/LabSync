import { Link } from 'react-router-dom';
import { UserAvatar } from '@/components/auth/profile/UserAvatar';
import { ROLE_META } from '@/constants/auth.constants';
import { ROUTES } from '@/routes/paths';
import type { User } from '@/types/auth.types';

interface SidebarUserCardProps {
  user: User;
  onNavigate?: () => void;
}

export function SidebarUserCard({ user, onNavigate }: SidebarUserCardProps) {
  return (
    <Link
      to={ROUTES.PROFILE}
      onClick={onNavigate}
      className="flex items-center gap-3 rounded-lg border bg-muted/30 p-3 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
    >
      <UserAvatar name={user.fullName} size="md" />
      <div className="min-w-0">
        <p className="truncate text-sm font-medium">{user.fullName}</p>
        <p className="truncate text-xs text-muted-foreground">{ROLE_META[user.role].label}</p>
      </div>
    </Link>
  );
}
