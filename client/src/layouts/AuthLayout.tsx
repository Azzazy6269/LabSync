import { Outlet } from 'react-router-dom';
import { AuthBrandPanel } from '@/components/auth/layout/AuthBrandPanel';
import { BrandLogo } from '@/components/auth/layout/BrandLogo';
import { ThemeToggle } from '@/components/auth/layout/ThemeToggle';

/** Shared shell for every authentication page: brand panel on the left, page content on the right. */
export function AuthLayout() {
  return (
    <div className="grid min-h-svh bg-background lg:grid-cols-2">
      <AuthBrandPanel />

      <div className="flex min-h-svh flex-col">
        <header className="flex items-center justify-between px-6 py-4 sm:px-10">
          <div className="lg:hidden">
            <BrandLogo />
          </div>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </header>

        <main className="flex flex-1 items-center justify-center px-6 py-8 sm:px-10">
          <div className="w-full max-w-lg">
            <Outlet />
          </div>
        </main>

        <footer className="px-6 py-5 text-center text-xs text-muted-foreground sm:px-10">
          Trouble with your account? Ask your lab administrator.
        </footer>
      </div>
    </div>
  );
}
