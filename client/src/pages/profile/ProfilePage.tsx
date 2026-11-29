import { useState } from 'react';
import { ProfileHeader } from '@/components/auth/profile/ProfileHeader';
import { ProfileNotices } from '@/components/auth/profile/ProfileNotices';
import { ProfileSkeleton } from '@/components/auth/profile/ProfileSkeleton';
import { ProfileStatCards } from '@/components/auth/profile/ProfileStatCards';
import { ProfileTopBar } from '@/components/auth/profile/ProfileTopBar';
import {
  ProfileWorkspace,
  type ProfileTab,
} from '@/components/auth/profile/ProfileWorkspace';
import { useAuth } from '@/hooks/useAuth';

export function ProfilePage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<ProfileTab>('profile');

  const handleEdit = () => {
    setTab('profile');
    document.getElementById('profile-workspace')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-svh bg-muted/30">
      <ProfileTopBar />

      <main className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        {user ? (
          <>
            <ProfileNotices user={user} />
            <ProfileHeader user={user} onEdit={handleEdit} />
            <ProfileStatCards user={user} />
            <ProfileWorkspace user={user} tab={tab} onTabChange={setTab} />
          </>
        ) : (
          <ProfileSkeleton />
        )}
      </main>
    </div>
  );
}
