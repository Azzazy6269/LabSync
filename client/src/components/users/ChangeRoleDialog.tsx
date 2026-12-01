import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { UserItem } from '@/types/users.types';
import { ChangeRoleForm } from './ChangeRoleForm';

interface ChangeRoleDialogProps {
  /** The dialog is open while a user is set. */
  user: UserItem | null;
  onOpenChange: (open: boolean) => void;
}

export function ChangeRoleDialog({ user, onOpenChange }: ChangeRoleDialogProps) {
  return (
    <Dialog open={user !== null} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Change role</DialogTitle>
          <DialogDescription>
            {user
              ? `Choose a new role for ${user.fullName}. Their personal details can’t be edited.`
              : 'Choose a new role.'}
          </DialogDescription>
        </DialogHeader>
        {user && <ChangeRoleForm key={user.id} user={user} onDone={() => onOpenChange(false)} />}
      </DialogContent>
    </Dialog>
  );
}
