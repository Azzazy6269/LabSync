import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail } from 'lucide-react';
import { toast } from 'sonner';

import { Form } from '@/components/ui/form';
import { AuthAlert } from '@/components/auth/common/AuthAlert';
import { SubmitButton } from '@/components/auth/common/SubmitButton';
import { TextField } from '@/components/auth/fields/TextField';
import { ROUTES } from '@/routes/paths';
import { getErrorMessage, useForgotPassword } from '@/hooks/useAuth';
import {
  forgotPasswordSchema,
  type ForgotPasswordInput,
} from '@/schemas/auth.schema';

export function ForgotPasswordForm() {
  const navigate = useNavigate();
  const forgotPassword = useForgotPassword();
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = (values: ForgotPasswordInput) => {
    setServerError(null);
    forgotPassword.mutate(values, {
      onSuccess: (res) => {
        toast.success(res.message || 'We sent a reset code to your email.');
        navigate(`${ROUTES.RESET_PASSWORD}?email=${encodeURIComponent(values.email)}`);
      },
      onError: (error) => setServerError(getErrorMessage(error)),
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
        {serverError && (
          <AuthAlert tone="error" title="Couldn’t send the code">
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

        <SubmitButton
          className="w-full"
          isLoading={forgotPassword.isPending}
          loadingText="Sending code…"
        >
          Send reset code
        </SubmitButton>
      </form>
    </Form>
  );
}
