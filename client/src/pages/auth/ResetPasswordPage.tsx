import { ShieldCheck } from 'lucide-react';
import { AuthFooterLink } from '@/components/auth/common/AuthFooterLink';
import { AuthPageHeader } from '@/components/auth/common/AuthPageHeader';
import { ResetPasswordForm } from '@/components/auth/forms/ResetPasswordForm';
import { ROUTES } from '@/routes/paths';

export function ResetPasswordPage() {
  return (
    <>
      <AuthPageHeader
        icon={ShieldCheck}
        title="Set a new password"
        description="Enter the code from your email, then choose a new password."
      />
      <ResetPasswordForm />
      <div className="mt-8">
        <AuthFooterLink prompt="Changed your mind?" to={ROUTES.LOGIN} label="Back to sign in" />
      </div>
    </>
  );
}
