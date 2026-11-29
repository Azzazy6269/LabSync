import { KeyRound, Mail, ShieldCheck } from 'lucide-react';
import { AuthFooterLink } from '@/components/auth/common/AuthFooterLink';
import { AuthPageHeader } from '@/components/auth/common/AuthPageHeader';
import {
  ProgressTimeline,
  type TimelineItem,
} from '@/components/auth/common/ProgressTimeline';
import { ForgotPasswordForm } from '@/components/auth/forms/ForgotPasswordForm';
import { ROUTES } from '@/routes/paths';

const STEPS: TimelineItem[] = [
  {
    title: 'Get a code',
    description: 'We email a 6-digit code to your address.',
    icon: Mail,
    status: 'current',
  },
  {
    title: 'Choose a new password',
    description: 'Enter the code and set a password you haven’t used before.',
    icon: KeyRound,
    status: 'upcoming',
  },
  {
    title: 'Sign back in',
    description: 'Use your new password straight away.',
    icon: ShieldCheck,
    status: 'upcoming',
  },
];

export function ForgotPasswordPage() {
  return (
    <>
      <AuthPageHeader
        icon={KeyRound}
        title="Forgot your password?"
        description="Enter your email and we’ll send you a code to reset it."
      />
      <ForgotPasswordForm />

      <div className="mt-8 rounded-xl border bg-muted/30 p-5">
        <p className="mb-4 text-sm font-medium">How the reset works</p>
        <ProgressTimeline items={STEPS} />
      </div>

      <div className="mt-8">
        <AuthFooterLink prompt="Remembered it?" to={ROUTES.LOGIN} label="Back to sign in" />
      </div>
    </>
  );
}
