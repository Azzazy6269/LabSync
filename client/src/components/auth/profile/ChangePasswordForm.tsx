import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Form } from '@/components/ui/form';
import { Separator } from '@/components/ui/separator';
import { AuthAlert } from '@/components/auth/common/AuthAlert';
import { SubmitButton } from '@/components/auth/common/SubmitButton';
import { PasswordField } from '@/components/auth/fields/PasswordField';
import { getErrorMessage, useChangePassword } from '@/hooks/useAuth';
import {
  changePasswordSchema,
  type ChangePasswordInput,
} from '@/schemas/auth.schema';

export function ChangePasswordForm() {
  const changePassword = useChangePassword();
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<ChangePasswordInput>({
    resolver: zodResolver(changePasswordSchema),
    mode: 'onTouched',
    defaultValues: { currentPassword: '', newPassword: '', repeatNewPassword: '' },
  });

  const onSubmit = (values: ChangePasswordInput) => {
    setServerError(null);
    changePassword.mutate(values, {
      onSuccess: (res) => {
        toast.success(res.message || 'Password updated.');
        form.reset();
      },
      onError: (error) => setServerError(getErrorMessage(error)),
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <Card>
          <CardHeader>
            <CardTitle>Change password</CardTitle>
            <CardDescription>
              Enter your current password first, then choose a new one.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            {serverError && (
              <AuthAlert tone="error" title="Couldn’t change your password">
                {serverError}
              </AuthAlert>
            )}

            <PasswordField
              control={form.control}
              name="currentPassword"
              label="Current password"
              autoComplete="current-password"
            />

            <Separator />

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
          </CardContent>

          <CardFooter className="justify-end border-t">
            <SubmitButton isLoading={changePassword.isPending} loadingText="Updating…">
              Update password
            </SubmitButton>
          </CardFooter>
        </Card>
      </form>
    </Form>
  );
}
