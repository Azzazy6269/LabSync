import { LoaderCircle, RefreshCw, ShieldCheck, TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { USER_ACTIONS, type UserActionKey } from '@/constants/users.constants';
import { useUser } from '@/hooks/useUsers';
import type { UserItem } from '@/types/users.types';
import { getStatusActions } from '@/utils/users.utils';
import { UserDetailsContent } from './UserDetailsContent';
import { UserDetailsSkeleton } from './UserDetailsSkeleton';

interface UserDetailsSheetProps {
  /** The sheet is open while an id is set. */
  userId: string | null;
  currentUserId?: string;
  onOpenChange: (open: boolean) => void;
  onChangeRole: (user: UserItem) => void;
  onAction: (user: UserItem, action: UserActionKey) => void;
}

export function UserDetailsSheet({
  userId,
  currentUserId,
  onOpenChange,
  onChangeRole,
  onAction,
}: UserDetailsSheetProps) {
  const { data: user, isPending, isError, refetch, isRefetching } = useUser(userId ?? undefined);
  const isSelf = user?.id === currentUserId;

  return (
    <Sheet open={userId !== null} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b p-6 text-left">
          <SheetTitle>User details</SheetTitle>
          <SheetDescription>Everything stored on this account.</SheetDescription>
        </SheetHeader>

        <div className="min-h-0 flex-1 overflow-y-auto">
          {isPending ? (
            <UserDetailsSkeleton />
          ) : isError || !user ? (
            <div className="flex flex-col items-center gap-4 p-10 text-center" role="alert">
              <div className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                <TriangleAlert className="size-6" />
              </div>
              <p className="text-sm text-muted-foreground">We couldn’t load this user.</p>
              <Button variant="outline" size="sm" onClick={() => void refetch()} disabled={isRefetching}>
                {isRefetching ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
                Try again
              </Button>
            </div>
          ) : (
            <UserDetailsContent user={user} />
          )}
        </div>

        {user && (
          <div className="flex flex-wrap gap-2 border-t p-4">
            <Button variant="outline" disabled={isSelf} onClick={() => onChangeRole(user)}>
              <ShieldCheck />
              Change role
            </Button>
            {getStatusActions(user.status).map((key) => {
              const config = USER_ACTIONS[key];
              const Icon = config.icon;
              return (
                <Button
                  key={key}
                  variant={config.destructive ? 'outline' : 'default'}
                  disabled={isSelf && config.destructive}
                  onClick={() => onAction(user, key)}
                >
                  <Icon />
                  {config.label}
                </Button>
              );
            })}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
