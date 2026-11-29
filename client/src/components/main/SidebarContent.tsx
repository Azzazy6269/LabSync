import { BrandLogo } from '@/components/auth/layout/BrandLogo';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import type { User } from '@/types/auth.types';
import { SidebarNav } from './SidebarNav';
import { SidebarUserCard } from './SidebarUserCard';

interface SidebarContentProps {
  user: User;
  /** Called after a link is clicked (used to close the mobile drawer). */
  onNavigate?: () => void;
}

/** Shared by the desktop sidebar and the mobile drawer. */
export function SidebarContent({ user, onNavigate }: SidebarContentProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 shrink-0 items-center border-b px-5">
        <BrandLogo />
      </div>

      <ScrollArea className="min-h-0 flex-1">
        <SidebarNav role={user.role} onNavigate={onNavigate} />
      </ScrollArea>

      <Separator />
      <div className="p-3">
        <SidebarUserCard user={user} onNavigate={onNavigate} />
      </div>
    </div>
  );
}
