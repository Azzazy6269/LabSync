import { toast } from 'sonner';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { USER_ACTIONS, type UserActionKey } from '@/constants/users.constants';
import { getErrorMessage } from '@/hooks/useAuth';
import { useDeleteUser, useUpdateUserStatus } from '@/hooks/useUsers';
import type { UserItem } from '@/types/users.types';

export interface UserActionTarget {
  user: UserItem;
  action: UserActionKey;
}

interface UserActionConfirmProps {
  target: UserActionTarget | null;
  onClose: () => void;
}

/** Confirms and runs a status change (approve, reject, suspend, reactivate) or a delete. */
export function UserActionConfirm({ target, onClose }: UserActionConfirmProps) {
  const updateStatus = useUpdateUserStatus();
  const deleteUser = useDeleteUser();

  const config = target ? USER_ACTIONS[target.action] : null;
  const name = target?.user.fullName ?? '';
  const isPending = updateStatus.isPending || deleteUser.isPending;

  const handleConfirm = () => {
    if (!target || !config) return;

    const callbacks = {
      onSuccess: () => {
        toast.success(config.successMessage(name));
        onClose();
      },
      onError: (error: unknown) => toast.error(getErrorMessage(error)),
    };

    if (config.targetStatus) {
      updateStatus.mutate(
        { id: target.user.id, payload: { status: config.targetStatus } },
        callbacks
      );
    } else {
      deleteUser.mutate(target.user.id, callbacks);
    }
  };

  return (
    <ConfirmDialog
      open={target !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title={config?.confirmTitle ?? ''}
      description={config?.confirmDescription(name) ?? ''}
      confirmLabel={config?.confirmLabel ?? 'Confirm'}
      destructive={config?.destructive}
      isPending={isPending}
      onConfirm={handleConfirm}
    />
  );
}
