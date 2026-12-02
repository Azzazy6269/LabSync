import { Link } from 'react-router-dom';
import { ClipboardCheck, KeyRound, MailCheck, UserCheck, UserPlus } from 'lucide-react';
import { ProgressTimeline, type TimelineItem } from '@/components/auth/common/ProgressTimeline';
import { Button, buttonVariants } from '@/components/ui/button';
import { ROUTES } from '@/routes/paths';
import type { CreatedAdmin } from './CreateAdminForm';

interface CreateAdminSuccessProps {
  admin: CreatedAdmin;
  onCreateAnother: () => void;
}

export function CreateAdminSuccess({ admin, onCreateAnother }: CreateAdminSuccessProps) {
  const items: TimelineItem[] = [
    {
      title: 'Account created',
      description: `${admin.fullName}’s details were saved.`,
      icon: UserCheck,
      status: 'done',
    },
    {
      title: 'They verify their email',
      description: `A verification code was sent to ${admin.email}. They enter it on the verify page.`,
      icon: MailCheck,
      status: 'current',
    },
    {
      title: 'You approve the account',
      description: 'It shows up as pending in User management once the email is verified.',
      icon: ClipboardCheck,
      status: 'upcoming',
    },
    {
      title: 'Admin access',
      description: 'They can sign in and manage users.',
      icon: KeyRound,
      status: 'upcoming',
    },
  ];

  const reviewLink = `${ROUTES.ADMIN_USERS}?status=PENDING_ADMIN_APPROVAL&q=${encodeURIComponent(admin.email)}`;

  return (
    <div className="space-y-8 animate-in fade-in-0 duration-500">
      <div className="space-y-4">
        <div className="flex size-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <UserPlus className="size-7" />
        </div>
        <div className="space-y-1.5">
          <h2 className="text-2xl font-semibold tracking-tight">Admin account created</h2>
          <p className="text-sm text-muted-foreground">Here’s what happens next.</p>
        </div>
      </div>

      <ProgressTimeline items={items} />

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link to={reviewLink} className={buttonVariants({ className: 'flex-1' })}>
          Open user management
        </Link>
        <Button variant="outline" className="flex-1" onClick={onCreateAnother}>
          Create another admin
        </Button>
      </div>
    </div>
  );
}
