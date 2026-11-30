import {
  cloneElement,
  useState,
  type MouseEvent,
  type ReactElement,
} from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { APP_NAME } from '@/constants/auth.constants';
import { useLogout } from '@/hooks/useAuth';
import { ROUTES } from '@/routes/paths';

interface SignOutConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Controlled confirmation dialog. Use it directly when the trigger lives in a menu. */
export function SignOutConfirmDialog({ open, onOpenChange }: SignOutConfirmDialogProps) {
  const navigate = useNavigate();
  const logout = useLogout();

  const handleConfirm = () => {
    logout();
    toast.success('You’ve been signed out.');
    navigate(ROUTES.LOGIN, { replace: true });
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Sign out of {APP_NAME}?</AlertDialogTitle>
          <AlertDialogDescription>
            You’ll need your email and password to get back in.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Stay signed in</AlertDialogCancel>
          <AlertDialogAction onClick={handleConfirm}>Sign out</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

interface SignOutDialogProps {
  /** Any button element. Clicking it opens the confirmation dialog. */
  children: ReactElement<{ onClick?: (event: MouseEvent<HTMLElement>) => void }>;
}

export function SignOutDialog({ children }: SignOutDialogProps) {
  const [open, setOpen] = useState(false);

  const trigger = cloneElement(children, {
    onClick: (event: MouseEvent<HTMLElement>) => {
      children.props.onClick?.(event);
      setOpen(true);
    },
  });

  return (
    <>
      {trigger}
      <SignOutConfirmDialog open={open} onOpenChange={setOpen} />
    </>
  );
}
