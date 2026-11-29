import { LogIn } from 'lucide-react';
import { AuthPageHeader } from '@/components/auth/common/AuthPageHeader';
import { RequestAccessCard } from '@/components/auth/common/RequestAccessCard';
import { SignInForm } from '@/components/auth/forms/SignInForm';
import { APP_NAME } from '@/constants/auth.constants';

export function SignInPage() {
  return (
    <>
      <AuthPageHeader
        icon={LogIn}
        title="Sign in"
        description={`Use the email and password you registered with on ${APP_NAME}.`}
      />
      <SignInForm />
      <div className="mt-8">
        <RequestAccessCard />
      </div>
    </>
  );
}
