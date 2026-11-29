import { useState } from 'react';
import { ProfileHeader } from '@/components/auth/profile/ProfileHeader';
import { ProfileNotices } from '@/components/auth/profile/ProfileNotices';
import { ProfileSkeleton } from '@/components/auth/profile/ProfileSkeleton';
import { ProfileStatCards } from '@/components/auth/profile/ProfileStatCards';
import {
  ProfileWorkspace,
  type ProfileTab,
} from '@/components/auth/profile/ProfileWorkspace';
import { useAuth } from '@/hooks/useAuth';

/** Rendered inside MainLayout, which already provides the navbar and sidebar. */
export function ProfilePage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<ProfileTab>('profile');

  const handleEdit = () => {
    setTab('profile');
    document.getElementById('profile-workspace')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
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
    </div>
  );
}
