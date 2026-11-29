import type { User } from '@/types/auth.types';
import { SidebarContent } from './SidebarContent';

export function Sidebar({ user }: { user: User }) {
  return (
    <aside className="sticky top-0 hidden h-svh w-64 shrink-0 border-r bg-background lg:block">
      <SidebarContent user={user} />
    </aside>
  );
}
