import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Briefcase, Fingerprint, Phone, User as UserIcon } from 'lucide-react';
import { toast } from 'sonner';
import { AuthAlert } from '@/components/auth/common/AuthAlert';
import { SubmitButton } from '@/components/auth/common/SubmitButton';
import { TextField } from '@/components/auth/fields/TextField';
import { Button } from '@/components/ui/button';
import { DialogFooter } from '@/components/ui/dialog';
import { Form } from '@/components/ui/form';
import { getErrorMessage } from '@/hooks/useAuth';
import { useUpdateUser } from '@/hooks/useUsers';
import {
  updateUserByIdSchema,
  type UpdateUserByIdInput,
} from '@/schemas/users.schema';
import type { UserRole } from '@/types/auth.types';
import type { UserItem } from '@/types/users.types';
import { UserRoleField } from './UserRoleField';

/** The update endpoint has no MEMBER role, so a member starts with no role selected. */
const toEditableRole = (role: UserRole): UpdateUserByIdInput['role'] =>
  role === 'MEMBER' ? undefined : role;

interface EditUserFormProps {
  user: UserItem;
  onDone: () => void;
}

export function EditUserForm({ user, onDone }: EditUserFormProps) {
  const updateUser = useUpdateUser();
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<UpdateUserByIdInput>({
    resolver: zodResolver(updateUserByIdSchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: user.fullName,
      phone: user.phone,
      nationalId: user.nationalId,
      jobTitle: user.jobTitle,
      role: toEditableRole(user.role),
    },
  });

  const { isDirty } = form.formState;

  const onSubmit = (values: UpdateUserByIdInput) => {
    // Send only what changed.
    const payload: UpdateUserByIdInput = {};
    if (values.fullName !== undefined && values.fullName !== user.fullName) payload.fullName = values.fullName;
    if (values.phone !== undefined && values.phone !== user.phone) payload.phone = values.phone;
    if (values.nationalId !== undefined && values.nationalId !== user.nationalId) payload.nationalId = values.nationalId;
    if (values.jobTitle !== undefined && values.jobTitle !== user.jobTitle) payload.jobTitle = values.jobTitle;
    if (values.role !== undefined && values.role !== user.role) payload.role = values.role;

    if (Object.keys(payload).length === 0) {
      onDone();
      return;
    }

    setServerError(null);
    updateUser.mutate(
      { id: user.id, payload },
      {
        onSuccess: () => {
          toast.success(`${user.fullName} was updated.`);
          onDone();
        },
        onError: (error) => setServerError(getErrorMessage(error)),
      }
    );
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-5">
        {serverError && (
          <AuthAlert tone="error" title="Couldn’t save the changes">
            {serverError}
          </AuthAlert>
        )}

        <div className="rounded-lg border bg-muted/30 px-3 py-2.5 text-sm">
          <span className="text-muted-foreground">Email </span>
          <span className="font-medium">{user.email}</span>
        </div>

        <TextField control={form.control} name="fullName" label="Full name" icon={UserIcon} autoComplete="off" />

        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            control={form.control}
            name="phone"
            label="Phone"
            icon={Phone}
            inputMode="numeric"
            maxLength={11}
            digitsOnly
            autoComplete="off"
          />
          <TextField
            control={form.control}
            name="nationalId"
            label="National ID"
            icon={Fingerprint}
            inputMode="numeric"
            maxLength={14}
            digitsOnly
            autoComplete="off"
          />
        </div>

        <TextField control={form.control} name="jobTitle" label="Job title" icon={Briefcase} autoComplete="off" />

        <UserRoleField control={form.control} />

        <DialogFooter>
          <Button type="button" variant="outline" onClick={onDone} disabled={updateUser.isPending}>
            Cancel
          </Button>
          <SubmitButton isLoading={updateUser.isPending} loadingText="Saving…" disabled={!isDirty}>
            Save changes
          </SubmitButton>
        </DialogFooter>
      </form>
    </Form>
  );
}
