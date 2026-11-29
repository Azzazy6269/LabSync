import { useState } from 'react';
import { Briefcase, CircleCheck, Eye, EyeOff, Fingerprint, Hash, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CopyButton } from '@/components/auth/common/CopyButton';
import type { User } from '@/types/auth.types';
import { maskNationalId } from '@/utils/auth.utils';
import { InfoRow } from './InfoRow';

export function AccountDetailsCard({ user }: { user: User }) {
  const [showNationalId, setShowNationalId] = useState(false);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Account details</CardTitle>
        <CardDescription>What’s stored on your lab account.</CardDescription>
      </CardHeader>
      <CardContent className="divide-y">
        <InfoRow icon={Mail} label="Email">
          <span className="flex flex-wrap items-center gap-x-2">
            {user.email}
            {user.isEmailVerified && (
              <span className="inline-flex items-center gap-1 text-xs font-normal text-emerald-600 dark:text-emerald-400">
                <CircleCheck className="size-3.5" />
                Verified
              </span>
            )}
          </span>
        </InfoRow>

        <InfoRow icon={Phone} label="Phone">
          {user.phone}
        </InfoRow>

        <InfoRow icon={Briefcase} label="Job title">
          {user.jobTitle}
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

        <InfoRow icon={Hash} label="User ID">
          <span className="flex items-center justify-between gap-2">
            <span className="truncate font-mono text-xs">{user.id}</span>
            <CopyButton value={user.id} label="User ID" />
          </span>
        </InfoRow>
      </CardContent>
    </Card>
  );
}
