import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { MainLayoutSkeleton } from '@/components/mainLayout/MainLayoutSkeleton';
import { MobileSidebar } from '@/components/mainLayout/MobileSidebar';
import { Navbar } from '@/components/mainLayout/Navbar';
import { Sidebar } from '@/components/mainLayout/Sidebar';
import { useAuth } from '@/hooks/useAuth';

/** App shell for signed-in pages: sidebar (items depend on the user's role), navbar and page content. */
export function MainLayout() {
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  if (!user) return <MainLayoutSkeleton />;

  return (
    <div className="flex min-h-svh bg-muted/30">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-md bg-background px-3 py-2 text-sm focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <Sidebar user={user} />
      <MobileSidebar user={user} open={menuOpen} onOpenChange={setMenuOpen} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar user={user} onOpenMenu={() => setMenuOpen(true)} />
        <main id="main-content" className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
