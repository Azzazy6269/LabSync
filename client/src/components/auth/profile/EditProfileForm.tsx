import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Briefcase, Lock, Mail, Phone, RotateCcw, User as UserIcon } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Form } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AuthAlert } from '@/components/auth/common/AuthAlert';
import { SubmitButton } from '@/components/auth/common/SubmitButton';
import { TextField } from '@/components/auth/fields/TextField';
import { getErrorMessage, useUpdateProfile } from '@/hooks/useAuth';
import {
  updateProfileSchema,
  type UpdateProfileInput,
} from '@/schemas/auth.schema';
import type { User } from '@/types/auth.types';

export function EditProfileForm({ user }: { user: User }) {
  const updateProfile = useUpdateProfile();
  const [serverError, setServerError] = useState<string | null>(null);

  const defaults = useMemo<UpdateProfileInput>(
    () => ({ fullName: user.fullName, phone: user.phone, jobTitle: user.jobTitle }),
    [user.fullName, user.phone, user.jobTitle]
  );

  const form = useForm<UpdateProfileInput>({
    resolver: zodResolver(updateProfileSchema),
    mode: 'onTouched',
    defaultValues: defaults,
  });

  const { reset } = form;
  const { isDirty } = form.formState;

  // Keep the form in sync after a successful save or a background refetch.
  useEffect(() => {
    reset(defaults);
  }, [defaults, reset]);

  const onSubmit = (values: UpdateProfileInput) => {
    // The API expects only the fields that changed.
    const payload: UpdateProfileInput = {};
    if (values.fullName !== undefined && values.fullName !== user.fullName) {
      payload.fullName = values.fullName;
    }
    if (values.phone !== undefined && values.phone !== user.phone) {
      payload.phone = values.phone;
    }
    if (values.jobTitle !== undefined && values.jobTitle !== user.jobTitle) {
      payload.jobTitle = values.jobTitle;
    }
    if (Object.keys(payload).length === 0) return;

    setServerError(null);
    updateProfile.mutate(payload, {
      onSuccess: (res) => toast.success(res.message || 'Profile updated.'),
      onError: (error) => setServerError(getErrorMessage(error)),
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <Card>
          <CardHeader>
            <CardTitle>Personal information</CardTitle>
            <CardDescription>
              Keep your contact details current so administrators can reach you.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            {serverError && (
              <AuthAlert tone="error" title="Couldn’t save your changes">
                {serverError}
              </AuthAlert>
            )}

            <TextField
              control={form.control}
              name="fullName"
              label="Full name"
              icon={UserIcon}
              autoComplete="name"
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <TextField
                control={form.control}
                name="phone"
                label="Phone"
                icon={Phone}
                inputMode="numeric"
                maxLength={11}
                digitsOnly
                autoComplete="tel"
              />
              <TextField
                control={form.control}
                name="jobTitle"
                label="Job title"
                icon={Briefcase}
                autoComplete="organization-title"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="profile-email">Email</Label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="profile-email"
                  value={user.email}
                  readOnly
                  disabled
                  className="pl-9 pr-9"
                />
                <Lock className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">
                Your email is your sign-in identity, so it can’t be changed here.
              </p>
            </div>
          </CardContent>

          <CardFooter className="justify-between gap-3 border-t">
            <p className="text-sm text-muted-foreground" role="status">
              {isDirty ? 'You have unsaved changes.' : 'Everything is up to date.'}
            </p>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                disabled={!isDirty || updateProfile.isPending}
                onClick={() => {
                  setServerError(null);
                  reset(defaults);
                }}
              >
                <RotateCcw />
                Discard
              </Button>
              <SubmitButton
                isLoading={updateProfile.isPending}
                loadingText="Saving…"
                disabled={!isDirty}
              >
                Save changes
              </SubmitButton>
            </div>
          </CardFooter>
        </Card>
      </form>
    </Form>
  );
}
