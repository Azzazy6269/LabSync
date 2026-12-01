import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { AuthAlert } from '@/components/auth/common/AuthAlert';
import { SubmitButton } from '@/components/auth/common/SubmitButton';
import { Button } from '@/components/ui/button';
import { DialogFooter } from '@/components/ui/dialog';
import { Form } from '@/components/ui/form';
import { ROLE_LABELS } from '@/constants/users.constants';
import { getErrorMessage } from '@/hooks/useAuth';
import { useUpdateUser } from '@/hooks/useUsers';
import { changeUserRoleSchema, type ChangeUserRoleInput } from '@/schemas/user-role.schema';
import type { UserRole } from '@/types/auth.types';
import type { UserItem } from '@/types/users.types';
import { UserRoleField } from './UserRoleField';

/** The update endpoint has no MEMBER role, so a member starts with nothing selected. */
const toEditableRole = (role: UserRole): ChangeUserRoleInput['role'] | undefined =>
  role === 'MEMBER' ? undefined : role;

interface ChangeRoleFormProps {
  user: UserItem;
  onDone: () => void;
}

export function ChangeRoleForm({ user, onDone }: ChangeRoleFormProps) {
  const updateUser = useUpdateUser();
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<ChangeUserRoleInput>({
    resolver: zodResolver(changeUserRoleSchema),
    defaultValues: { role: toEditableRole(user.role) },
  });

  const selectedRole = form.watch('role');
  const canSave = Boolean(selectedRole) && selectedRole !== user.role;

  const onSubmit = (values: ChangeUserRoleInput) => {
    setServerError(null);
    // Only the role is sent. Personal details are never edited from this page.
    updateUser.mutate(
      { id: user.id, payload: { role: values.role } },
      {
        onSuccess: () => {
          toast.success(`${user.fullName} is now ${ROLE_LABELS[values.role].toLowerCase()}.`);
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
          <AuthAlert tone="error" title="Couldn’t change the role">
            {serverError}
          </AuthAlert>
        )}

        <div className="flex items-center justify-between gap-3 rounded-lg border bg-muted/30 px-3 py-2.5 text-sm">
          <span className="text-muted-foreground">Current role</span>
          <span className="font-medium">{ROLE_LABELS[user.role]}</span>
        </div>

        <UserRoleField control={form.control} />

        {canSave && selectedRole === 'ADMIN' && (
          <AuthAlert tone="warning">
            Admins can approve, suspend and delete every account. Only give this role to people you trust.
          </AuthAlert>
        )}
        {canSave && user.role === 'ADMIN' && selectedRole !== 'ADMIN' && (
          <AuthAlert tone="warning">
            This person will lose access to the admin pages.
          </AuthAlert>
        )}

        <DialogFooter>
          <Button type="button" variant="outline" onClick={onDone} disabled={updateUser.isPending}>
            Cancel
          </Button>
          <SubmitButton isLoading={updateUser.isPending} loadingText="Saving…" disabled={!canSave}>
            Change role
          </SubmitButton>
        </DialogFooter>
      </form>
    </Form>
  );
}
