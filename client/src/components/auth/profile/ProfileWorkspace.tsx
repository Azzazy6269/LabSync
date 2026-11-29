import { LockKeyhole, User as UserIcon } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { User } from '@/types/auth.types';
import { AccountDetailsCard } from './AccountDetailsCard';
import { ChangePasswordForm } from './ChangePasswordForm';
import { EditProfileForm } from './EditProfileForm';
import { SecurityTips } from './SecurityTips';
import { SessionCard } from './SessionCard';

export type ProfileTab = 'profile' | 'security';

interface ProfileWorkspaceProps {
  user: User;
  tab: ProfileTab;
  onTabChange: (tab: ProfileTab) => void;
}

export function ProfileWorkspace({ user, tab, onTabChange }: ProfileWorkspaceProps) {
  return (
    <div id="profile-workspace" className="grid scroll-mt-20 gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <Tabs
        value={tab}
        onValueChange={(value) => onTabChange(value as ProfileTab)}
        className="min-w-0"
      >
        <TabsList>
          <TabsTrigger value="profile">
            <UserIcon className="size-4" />
            Personal information
          </TabsTrigger>
          <TabsTrigger value="security">
            <LockKeyhole className="size-4" />
            Security
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-4">
          <EditProfileForm user={user} />
        </TabsContent>

        <TabsContent value="security" className="mt-4 space-y-6">
          <ChangePasswordForm />
          <SecurityTips />
        </TabsContent>
      </Tabs>

      <aside className="space-y-6">
        <AccountDetailsCard user={user} />
        <SessionCard />
      </aside>
    </div>
  );
}
