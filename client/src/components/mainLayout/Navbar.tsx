import { Menu } from 'lucide-react';
import { ThemeToggle } from '@/components/auth/layout/ThemeToggle';
import { NotificationsMenu } from '@/components/notifications/NotificationsMenu';
import { Button } from '@/components/ui/button';
import type { User } from '@/types/auth.types';
import { PageTitle } from './PageTitle';
import { UserMenu } from './UserMenu';

interface NavbarProps {
  user: User;
  onOpenMenu: () => void;
}

export function Navbar({ user, onOpenMenu }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur sm:px-6">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={onOpenMenu}
        aria-label="Open navigation"
      >
        <Menu />
      </Button>

      <div className="min-w-0 flex-1">
        <PageTitle role={user.role} />
      </div>

      <div className="flex items-center gap-1">
        <NotificationsMenu />
        <ThemeToggle />
        <UserMenu user={user} />
      </div>
    </header>
  );
}