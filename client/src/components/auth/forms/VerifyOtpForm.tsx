import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, MailCheck } from 'lucide-react';

import { Form } from '@/components/ui/form';
import { AuthAlert } from '@/components/auth/common/AuthAlert';
import { AuthFooterLink } from '@/components/auth/common/AuthFooterLink';
import { AuthPageHeader } from '@/components/auth/common/AuthPageHeader';
import { SubmitButton } from '@/components/auth/common/SubmitButton';
import { OtpField } from '@/components/auth/fields/OtpField';
import { TextField } from '@/components/auth/fields/TextField';
import { ResendCodeButton } from '@/components/auth/otp/ResendCodeButton';
import { VerificationSuccess } from '@/components/auth/otp/VerificationSuccess';
import { ROUTES } from '@/routes/paths';
import {
  getErrorMessage,
  useResendOtp,
  useVerifyOtp,
} from '@/hooks/useAuth';
import { verifyOtpSchema, type VerifyOtpInput } from '@/schemas/auth.schema';

export function VerifyOtpForm() {
  const [params] = useSearchParams();
  const emailFromUrl = params.get('email') ?? '';
  const verifyOtp = useVerifyOtp();
  const resendOtp = useResendOtp();
  const [serverError, setServerError] = useState<string | null>(null);
  const [verifiedEmail, setVerifiedEmail] = useState<string | null>(null);

  const form = useForm<VerifyOtpInput>({
    resolver: zodResolver(verifyOtpSchema),
    defaultValues: { email: emailFromUrl, otp: '' },
  });

  const email = form.watch('email');

  const onSubmit = (values: VerifyOtpInput) => {
    if (verifyOtp.isPending) return;
    setServerError(null);
    verifyOtp.mutate(values, {
      onSuccess: () => setVerifiedEmail(values.email),
      onError: (error) => {
        setServerError(getErrorMessage(error));
        form.setValue('otp', '');
      },
    });
  };

  if (verifiedEmail !== null) return <VerificationSuccess email={verifiedEmail} />;

  return (
    <>
      <AuthPageHeader
        icon={MailCheck}
        title="Check your email"
        description={
          emailFromUrl
            ? 'We sent a 6-digit code to the address below. Enter it to confirm your account.'
            : 'Enter your email and the 6-digit code we sent you to confirm your account.'
        }
      />
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
        {serverError && (
          <AuthAlert tone="error" title="That code didn’t work">
            {serverError}
          </AuthAlert>
        )}

        {emailFromUrl ? (
          <div className="flex items-center justify-between gap-3 rounded-lg border bg-muted/30 px-3 py-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-muted-foreground" />
              <span className="truncate text-sm font-medium">{emailFromUrl}</span>
            </div>
            <Link
              to={ROUTES.SIGNUP}
              className="shrink-0 text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Wrong email?
            </Link>
          </div>
        ) : (
          <TextField
            control={form.control}
            name="email"
            label="Email"
            type="email"
            icon={Mail}
            placeholder="name@university.edu.eg"
            autoComplete="email"
          />
        )}

        <OtpField
          control={form.control}
          name="otp"
          autoFocus
          disabled={verifyOtp.isPending}
          onComplete={() => void form.handleSubmit(onSubmit)()}
        />

        <SubmitButton className="w-full" isLoading={verifyOtp.isPending} loadingText="Verifying…">
          Verify email
        </SubmitButton>

        <div className="flex flex-col items-center gap-1 text-center">
          <p className="text-sm text-muted-foreground">Didn’t get the code? Check spam first.</p>
          <ResendCodeButton
            disabled={!email}
            onResend={() => resendOtp.mutateAsync({ email })}
            startCoolingDown={Boolean(emailFromUrl)}
          />
        </div>
      </form>
    </Form>
      <div className="mt-8">
        <AuthFooterLink prompt="Already verified?" to={ROUTES.LOGIN} label="Sign in" />
      </div>
    </>
  );
}
