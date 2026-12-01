import { useState } from 'react';
import {
  CalendarDays,
  CircleCheck,
  Clock,
  Eye,
  EyeOff,
  Fingerprint,
  Hash,
  Mail,
  Phone,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { InfoRow } from '@/components/auth/profile/InfoRow';
import { RoleBadge } from '@/components/auth/profile/RoleBadge';
import { UserAvatar } from '@/components/auth/profile/UserAvatar';
import { CopyButton } from '@/components/auth/common/CopyButton';
import { Button } from '@/components/ui/button';
import { ROLE_META, STATUS_META } from '@/constants/auth.constants';
import type { UserItem } from '@/types/users.types';
import { formatDate, maskNationalId } from '@/utils/auth.utils';
import { UserStatusBadge } from './UserStatusBadge';

export function UserDetailsContent({ user }: { user: UserItem }) {
  const [showNationalId, setShowNationalId] = useState(false);
  const statusMeta = user.status ? STATUS_META[user.status] : null;

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center gap-4">
        <UserAvatar name={user.fullName} size="xl" />
        <div className="min-w-0 space-y-1.5">
          <p className="truncate text-lg font-semibold tracking-tight">{user.fullName}</p>
          <p className="truncate text-sm text-muted-foreground">{user.jobTitle}</p>
          <div className="flex flex-wrap gap-2">
            <RoleBadge role={user.role} />
            <UserStatusBadge status={user.status} />
          </div>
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
