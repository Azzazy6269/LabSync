import { Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { APP_NAME } from '@/constants/auth.constants';
import { ROUTES } from '@/routes/paths';

export function RequestAccessCard() {
  return (
    <div className="rounded-xl border bg-muted/40 p-4">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-background text-muted-foreground ring-1 ring-border">
          <UserPlus className="size-4" />
        </span>
        <div className="space-y-1">
          <p className="text-sm font-medium">New to {APP_NAME}?</p>
          <p className="text-sm text-muted-foreground">
            Create an account and an administrator will review it before you get access.
          </p>
        </div>
      </div>
      <Link
        to={ROUTES.SIGNUP}
        className={buttonVariants({ variant: 'outline', className: 'mt-4 w-full' })}
      >
        Request access
      </Link>
    </div>
  );
}
