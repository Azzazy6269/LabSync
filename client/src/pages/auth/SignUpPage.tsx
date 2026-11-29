import { UserPlus } from 'lucide-react';
import { AuthFooterLink } from '@/components/auth/common/AuthFooterLink';
import { AuthPageHeader } from '@/components/auth/common/AuthPageHeader';
import { SignUpForm } from '@/components/auth/forms/SignUpForm';
import { ROUTES } from '@/routes/paths';

export function SignUpPage() {
  return (
    <>
      <AuthPageHeader
        icon={UserPlus}
        title="Request lab access"
        description="Create your account in three short steps. An administrator approves it before you can sign in."
      />
      <SignUpForm />
      <div className="mt-8">
        <AuthFooterLink prompt="Already have an account?" to={ROUTES.LOGIN} label="Sign in" />
      </div>
    </>
  );
}
