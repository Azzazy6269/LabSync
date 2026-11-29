import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail } from 'lucide-react';
import { toast } from 'sonner';

import { buttonVariants } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { AuthAlert } from '@/components/auth/common/AuthAlert';
import { SubmitButton } from '@/components/auth/common/SubmitButton';
import { PasswordField } from '@/components/auth/fields/PasswordField';
import { TextField } from '@/components/auth/fields/TextField';
import { ROUTES } from '@/routes/paths';
import { getErrorMessage, useSignIn } from '@/hooks/useAuth';
import { signInSchema, type SignInInput } from '@/schemas/auth.schema';
import { getLocationState } from '@/utils/auth.utils';

export function SignInForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = getLocationState(location.state);
  const signIn = useSignIn();
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<SignInInput>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: state.email ?? '', password: '' },
  });

  const email = form.watch('email');
  // The API only returns a message, so we read it to pick the right guidance.
  const needsVerification = serverError ? /verif/i.test(serverError) : false;
  const accessIssue = serverError ? /approv|pending|suspend|reject/i.test(serverError) : false;

  const onSubmit = (values: SignInInput) => {
    setServerError(null);
    signIn.mutate(values, {
      onSuccess: (res) => {
        toast.success(res.message || 'Welcome back.');
        navigate(state.from ?? ROUTES.DASHBOARD, { replace: true });
      },
      onError: (error) => setServerError(getErrorMessage(error)),
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
        {state.notice && !serverError && <AuthAlert tone="success">{state.notice}</AuthAlert>}

        {serverError && (
          <AuthAlert
            tone={accessIssue ? 'warning' : 'error'}
            title={accessIssue ? 'Access isn’t available yet' : 'Couldn’t sign you in'}
            action={
              needsVerification ? (
                <Link
                  to={`${ROUTES.VERIFY_OTP}?email=${encodeURIComponent(email)}`}
                  className={buttonVariants({ variant: 'outline', size: 'sm' })}
                >
                  Verify your email
                </Link>
              ) : undefined
            }
          >
            {serverError}
          </AuthAlert>
        )}

        <TextField
          control={form.control}
          name="email"
          label="Email"
          type="email"
          icon={Mail}
          placeholder="name@university.edu.eg"
          autoComplete="email"
          autoFocus
        />

        <PasswordField
          control={form.control}
          name="password"
          label="Password"
          autoComplete="current-password"
          labelAction={
            <Link
              to={ROUTES.FORGOT_PASSWORD}
              className="text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Forgot password?
            </Link>
          }
        />

        <SubmitButton className="w-full" isLoading={signIn.isPending} loadingText="Signing in…">
          Sign in
        </SubmitButton>
      </form>
    </Form>
  );
}
