import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Briefcase, Fingerprint, Mail, Phone, User as UserIcon } from 'lucide-react';
import { toast } from 'sonner';
import { AuthAlert } from '@/components/auth/common/AuthAlert';
import { SubmitButton } from '@/components/auth/common/SubmitButton';
import { PasswordField } from '@/components/auth/fields/PasswordField';
import { TextField } from '@/components/auth/fields/TextField';
import { Checkbox } from '@/components/ui/checkbox';
import { Form } from '@/components/ui/form';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { getErrorMessage, useCreateAdmin } from '@/hooks/useAuth';
import { createAdminSchema, type CreateAdminInput } from '@/schemas/auth.schema';
import type { User } from '@/types/auth.types';
import { getFieldErrors } from '@/utils/auth.utils';

interface CreateAdminFormProps {
  onCreated: (user: User) => void;
}

/** One form, two sections. The role is not a field: the endpoint always creates an ADMIN. */
export function CreateAdminForm({ onCreated }: CreateAdminFormProps) {
  const createAdmin = useCreateAdmin();
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const form = useForm<CreateAdminInput>({
    resolver: zodResolver(createAdminSchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      repeatPassword: '',
      phone: '',
      nationalId: '',
    },
  });

  const onSubmit = (values: CreateAdminInput) => {
    setServerError(null);
    createAdmin.mutate(values, {
      onSuccess: (res) => {
        toast.success(res.message || 'Admin account created.');
        onCreated(res.data.user);
      },
      onError: (error) => {
        // Show field-level errors from the API next to their inputs.
        const fieldErrors = getFieldErrors(error);
        if (fieldErrors) {
          Object.entries(fieldErrors).forEach(([key, messages]) => {
            if (key in values) {
              form.setError(key as keyof CreateAdminInput, { type: 'server', message: messages[0] });
            }
          });
        }
        setServerError(getErrorMessage(error));
      },
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
        <AuthAlert tone="warning" title="Admin is the most powerful role">
          Admins approve, suspend and delete every account. Share the password through a secure
          channel and ask the new admin to change it after the first sign-in.
        </AuthAlert>

        {serverError && (
          <AuthAlert tone="error" title="Couldn’t create the account">
            {serverError}
          </AuthAlert>
        )}

        <section className="space-y-5">
          <div>
            <h2 className="text-sm font-medium">Sign-in details</h2>
            <p className="text-sm text-muted-foreground">What the new admin uses to sign in.</p>
          </div>
          <TextField
            control={form.control}
            name="email"
            label="Email"
            type="email"
            icon={Mail}
            placeholder="name@university.edu.eg"
            autoComplete="off"
            autoFocus
          />
          <PasswordField
            control={form.control}
            name="password"
            label="Password"
            autoComplete="new-password"
            showStrength
            showRequirements
          />
          <PasswordField
            control={form.control}
            name="repeatPassword"
            label="Confirm password"
            autoComplete="new-password"
          />
        </section>

        <Separator />

        <section className="space-y-5">
          <div>
            <h2 className="text-sm font-medium">Personal details</h2>
            <p className="text-sm text-muted-foreground">As they appear on official documents.</p>
          </div>
          <TextField
            control={form.control}
            name="fullName"
            label="Full name"
            icon={UserIcon}
            autoComplete="off"
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField
              control={form.control}
              name="phone"
              label="Phone"
              icon={Phone}
              placeholder="01XXXXXXXXX"
              inputMode="numeric"
              maxLength={11}
              digitsOnly
              autoComplete="off"
              description="11 digits, starting with 01."
            />
            <TextField
              control={form.control}
              name="nationalId"
              label="National ID"
              icon={Fingerprint}
              placeholder="14 digits"
              inputMode="numeric"
              maxLength={14}
              digitsOnly
              autoComplete="off"
              description="14 digits."
            />
          </div>
          
        </section>

        <div className="flex items-start gap-3 rounded-lg border bg-muted/30 p-3">
          <Checkbox
            id="confirm-admin"
            checked={confirmed}
            onCheckedChange={(checked) => setConfirmed(checked === true)}
            className="mt-0.5"
          />
          <Label
            htmlFor="confirm-admin"
            className="text-sm font-normal leading-relaxed text-muted-foreground"
          >
            These details are correct, and this person should get full administrator access.
          </Label>
        </div>

        <SubmitButton
          className="w-full"
          isLoading={createAdmin.isPending}
          loadingText="Creating account…"
          disabled={!confirmed}
        >
          Create admin account
        </SubmitButton>
      </form>
    </Form>
  );
}
