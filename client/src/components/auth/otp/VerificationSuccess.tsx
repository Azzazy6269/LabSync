import { Link } from 'react-router-dom';
import { ClipboardCheck, KeyRound, MailCheck, UserCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/routes/paths';
import {
  ProgressTimeline,
  type TimelineItem,
} from '@/components/auth/common/ProgressTimeline';

const ITEMS: TimelineItem[] = [
  {
    title: 'Account created',
    description: 'Your details were saved.',
    icon: UserCheck,
    status: 'done',
  },
  {
    title: 'Email verified',
    description: 'Your address is confirmed.',
    icon: MailCheck,
    status: 'done',
  },
  {
    title: 'Administrator review',
    description: 'An admin checks your request. You can sign in once it is approved.',
    icon: ClipboardCheck,
    status: 'current',
  },
  {
    title: 'Access granted',
    description: 'Sign in and start working in the lab workspace.',
    icon: KeyRound,
    status: 'upcoming',
  },
];

export function VerificationSuccess({ email }: { email: string }) {
  return (
    <div className="space-y-8 animate-in fade-in-0 duration-500">
      <div className="space-y-4">
        <div className="flex size-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <MailCheck className="size-7" />
        </div>
        <div className="space-y-1.5">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Email verified</h1>
          <p className="text-sm text-muted-foreground">
            {email ? `${email} is confirmed.` : 'Your email is confirmed.'} Here’s what happens
            next.
          </p>
        </div>
      </div>

      <ProgressTimeline items={ITEMS} />

      <Button asChild className="w-full">
        <Link to={ROUTES.LOGIN}>Go to sign in</Link>
      </Button>
    </div>
  );
}
