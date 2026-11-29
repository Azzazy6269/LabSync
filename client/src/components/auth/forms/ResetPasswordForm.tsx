import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail } from 'lucide-react';
import { toast } from 'sonner';

import { Form } from '@/components/ui/form';
import { Separator } from '@/components/ui/separator';
import { AuthAlert } from '@/components/auth/common/AuthAlert';
import { SubmitButton } from '@/components/auth/common/SubmitButton';
import { OtpField } from '@/components/auth/fields/OtpField';
import { PasswordField } from '@/components/auth/fields/PasswordField';
import { TextField } from '@/components/auth/fields/TextField';
import { ResendCodeButton } from '@/components/auth/otp/ResendCodeButton';
import { ROUTES } from '@/routes/paths';
import {
  getErrorMessage,
  useForgotPassword,
  useResetPassword,
} from '@/hooks/useAuth';
import {
  resetPasswordSchema,
  type ResetPasswordInput,
} from '@/schemas/auth.schema';

export function ResetPasswordForm() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const emailFromUrl = params.get('email') ?? '';
  const resetPassword = useResetPassword();
  const forgotPassword = useForgotPassword();
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { email: emailFromUrl, otp: '', newPassword: '', repeatNewPassword: '' },
  });

  const email = form.watch('email');

  const onSubmit = (values: ResetPasswordInput) => {
    setServerError(null);
    resetPassword.mutate(values, {
      onSuccess: (res) => {
        toast.success(res.message || 'Password updated.');
        navigate(ROUTES.LOGIN, {
          replace: true,
          state: {
            email: values.email,
            notice: 'Your password was updated. Sign in with the new one.',
          },
        });
      },
      onError: (error) => setServerError(getErrorMessage(error)),
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
        {serverError && (
          <AuthAlert tone="error" title="Couldn’t reset your password">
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
              to={ROUTES.FORGOT_PASSWORD}
              className="shrink-0 text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Change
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

        <div className="space-y-2">
          <OtpField control={form.control} name="otp" label="Code from your email" autoFocus />
          <div className="flex justify-center">
            <ResendCodeButton
              disabled={!email}
              onResend={() => forgotPassword.mutateAsync({ email })}
              startCoolingDown={Boolean(emailFromUrl)}
            />
          </div>
        </div>

        <Separator />

        <div className="space-y-5">
          <PasswordField
            control={form.control}
            name="newPassword"
            label="New password"
            autoComplete="new-password"
            showStrength
            showRequirements
          />
          <PasswordField
            control={form.control}
            name="repeatNewPassword"
            label="Confirm new password"
            autoComplete="new-password"
          />
        </div>

        <SubmitButton
          className="w-full"
          isLoading={resetPassword.isPending}
          loadingText="Updating password…"
        >
          Update password
        </SubmitButton>
      </form>
    </Form>
  );
}
