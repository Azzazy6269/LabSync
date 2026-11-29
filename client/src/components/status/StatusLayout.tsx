import type { ReactNode } from 'react';
import { BrandLogo } from '@/components/auth/layout/BrandLogo';
import { ThemeToggle } from '@/components/auth/layout/ThemeToggle';

/** Full-screen frame for standalone status pages (suspended, unauthorized). */
export function StatusLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col bg-muted/30">
      <header className="flex items-center justify-between px-6 py-4 sm:px-10">
        <BrandLogo />
        <ThemeToggle />
      </header>

      <main className="flex flex-1 items-center justify-center px-6 py-8">
        <div className="w-full max-w-xl">{children}</div>
      </main>

      <footer className="px-6 py-5 text-center text-xs text-muted-foreground">
        Need help? Contact your lab administrator.
      </footer>
    </div>
  );
}
