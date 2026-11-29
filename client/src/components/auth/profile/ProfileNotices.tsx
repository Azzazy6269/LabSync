import { Link } from 'react-router-dom';
import { buttonVariants } from '@/components/ui/button';
import { AuthAlert } from '@/components/auth/common/AuthAlert';
import { STATUS_META } from '@/constants/auth.constants';
import { ROUTES } from '@/routes/paths';
import type { User } from '@/types/auth.types';

export function ProfileNotices({ user }: { user: User }) {
  const status = STATUS_META[user.status];
  const showStatus = user.status !== 'APPROVED';

  if (!showStatus && user.isEmailVerified) return null;

  return (
    <div className="space-y-3">
      {showStatus && (
        <AuthAlert tone={status.tone === 'danger' ? 'error' : 'warning'} title={status.label}>
          {status.description}
        </AuthAlert>
      )}
      {!user.isEmailVerified && (
        <AuthAlert
          tone="warning"
          title="Verify your email"
          action={
            <Link
              to={`${ROUTES.VERIFY_OTP}?email=${encodeURIComponent(user.email)}`}
              className={buttonVariants({ variant: 'outline', size: 'sm' })}
            >
              Enter verification code
            </Link>
          }
        >
          Your email address isn’t confirmed yet.
        </AuthAlert>
      )}
    </div>
  );
}
