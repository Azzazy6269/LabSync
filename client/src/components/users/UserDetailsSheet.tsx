import { useState } from 'react';
import {
  CalendarDays,
  CircleCheck,
  Clock,
  Eye,
  EyeOff,
  Fingerprint,
  Hash,
  LoaderCircle,
  Mail,
  Phone,
  RefreshCw,
  ShieldCheck,
  TriangleAlert,
  UserCheck,
} from 'lucide-react';
import { CopyButton } from '@/components/auth/common/CopyButton';
import { InfoRow } from '@/components/auth/profile/InfoRow';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Skeleton } from '@/components/ui/skeleton';
import { ROLE_META, STATUS_META } from '@/constants/auth.constants';
import { USER_ACTIONS, type UserActionKey } from '@/constants/users.constants';
import { useUser } from '@/hooks/useUsers';
import type { UserItem } from '@/types/users.types';
import { formatDate, maskNationalId } from '@/utils/auth.utils';
import { getStatusActions } from '@/utils/users.utils';
import { UserRoleTag, UserStatusBadge } from './UserBadges';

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

function UserDetailsContent({ user }: { user: UserItem }) {
  const [showNationalId, setShowNationalId] = useState(false);
  const statusMeta = user.status ? STATUS_META[user.status] : null;

  return (
    <div className="space-y-6 p-6">
      <div className="space-y-2">
        <p className="text-xl font-semibold tracking-tight">{user.fullName}</p>
        <p className="text-sm text-muted-foreground">{user.jobTitle}</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <UserRoleTag role={user.role} />
          <UserStatusBadge status={user.status} />
        </div>
      </div>

      {statusMeta && user.status !== 'APPROVED' && (
        <p className="rounded-lg border bg-muted/30 p-3 text-sm text-muted-foreground">
          {statusMeta.description}
        </p>
      )}

      <section className="space-y-1">
        <h3 className="text-sm font-medium">Contact</h3>
        <div className="divide-y">
          <InfoRow icon={Mail} label="Email">
            <span className="flex flex-wrap items-center gap-x-2">
              {user.email}
              {user.isEmailVerified === true && (
                <span className="inline-flex items-center gap-1 text-xs font-normal text-emerald-600 dark:text-emerald-400">
                  <CircleCheck className="size-3.5" />
                  Verified
                </span>
              )}
              {user.isEmailVerified === false && (
                <span className="text-xs font-normal text-amber-600 dark:text-amber-400">
                  Not verified
                </span>
              )}
            </span>
          </InfoRow>

          <InfoRow icon={Phone} label="Phone">
            {user.phone}
          </InfoRow>

          <InfoRow icon={Fingerprint} label="National ID">
            <span className="flex items-center justify-between gap-2">
              <span className="font-mono tracking-wide">
                {showNationalId ? user.nationalId : maskNationalId(user.nationalId)}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-7 text-muted-foreground"
                onClick={() => setShowNationalId((current) => !current)}
                aria-label={showNationalId ? 'Hide national ID' : 'Show national ID'}
                aria-pressed={showNationalId}
              >
                {showNationalId ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
              </Button>
            </span>
          </InfoRow>
        </div>
      </section>

      <section className="space-y-1">
        <h3 className="text-sm font-medium">Account</h3>
        <div className="divide-y">
          <InfoRow icon={ShieldCheck} label="Role">
            <span className="block">{ROLE_META[user.role].label}</span>
            <span className="block text-xs font-normal text-muted-foreground">
              {ROLE_META[user.role].description}
            </span>
          </InfoRow>

          <InfoRow icon={CalendarDays} label="Joined">
            {formatDate(user.createdAt)}
          </InfoRow>

          <InfoRow icon={Clock} label="Last updated">
            {formatDate(user.updatedAt)}
          </InfoRow>

          {user.approvedById && (
            <InfoRow icon={UserCheck} label="Approved by (user ID)">
              <span className="flex items-center justify-between gap-2">
                <span className="truncate font-mono text-xs">{user.approvedById}</span>
                <CopyButton value={user.approvedById} label="Approver ID" />
              </span>
            </InfoRow>
          )}

          <InfoRow icon={Hash} label="User ID">
            <span className="flex items-center justify-between gap-2">
              <span className="truncate font-mono text-xs">{user.id}</span>
              <CopyButton value={user.id} label="User ID" />
            </span>
          </InfoRow>
        </div>
      </section>
    </div>
  );
}

function UserDetailsSkeleton() {
  return (
    <div className="space-y-6 p-6" aria-busy="true" aria-label="Loading user details">
      <div className="space-y-2">
        <Skeleton className="h-6 w-44" />
        <Skeleton className="h-4 w-28" />
        <div className="flex gap-4">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-5 w-28 rounded-full" />
        </div>
      </div>
      {[3, 4].map((rows, group) => (
        <div key={group} className="space-y-4">
          <Skeleton className="h-4 w-20" />
          {Array.from({ length: rows }).map((_, index) => (
            <div key={index} className="flex items-center gap-3">
              <Skeleton className="size-8 rounded-md" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
