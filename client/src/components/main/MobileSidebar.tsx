import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import type { User } from '@/types/auth.types';
import { SidebarContent } from './SidebarContent';

interface MobileSidebarProps {
  user: User;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileSidebar({ user, open, onOpenChange }: MobileSidebarProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-72 gap-0 p-0 lg:hidden">
        <SheetHeader className="sr-only">
          <SheetTitle>Navigation</SheetTitle>
          <SheetDescription>Browse the pages available to your role.</SheetDescription>
        </SheetHeader>
        <SidebarContent user={user} onNavigate={() => onOpenChange(false)} />
      </SheetContent>
    </Sheet>
  );
}
