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

interface SignOutDialogProps {
  /** Any button element. Clicking it opens the confirmation dialog. */
  children: ReactElement<{ onClick?: (event: MouseEvent<HTMLElement>) => void }>;
}

export function SignOutDialog({ children }: SignOutDialogProps) {
  const navigate = useNavigate();
  const logout = useLogout();
  const [open, setOpen] = useState(false);

  const handleConfirm = () => {
    logout();
    toast.success('You’ve been signed out.');
    navigate(ROUTES.LOGIN, { replace: true });
  };

  const trigger = cloneElement(children, {
    onClick: (event: MouseEvent<HTMLElement>) => {
      children.props.onClick?.(event);
      setOpen(true);
    },
  });

  return (
    <>
      {trigger}
      <AlertDialog open={open} onOpenChange={setOpen}>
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
    </>
  );
}
