import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BrandLogo } from '@/components/auth/layout/BrandLogo';
import { ThemeToggle } from '@/components/auth/layout/ThemeToggle';
import { SignOutDialog } from './SignOutDialog';

/** Slim header so the profile page works on its own. Remove it if your app shell already has one. */
export function ProfileTopBar() {
  return (
    <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <BrandLogo />
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <SignOutDialog>
            <Button variant="ghost" size="sm">
              <LogOut />
              Sign out
            </Button>
          </SignOutDialog>
        </div>
      </div>
    </header>
  );
}
