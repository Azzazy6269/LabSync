import { Button } from '@/components/ui/button';
import { AuthAlert } from '@/components/auth/common/AuthAlert';

interface PendingApprovalsBannerProps {
  count: number;
  onReview: () => void;
}

export function PendingApprovalsBanner({ count, onReview }: PendingApprovalsBannerProps) {
  return (
    <AuthAlert
      tone="warning"
      title={count === 1 ? '1 account is waiting for approval' : `${count} accounts are waiting for approval`}
      action={
        <Button size="sm" variant="outline" onClick={onReview}>
          Review pending requests
        </Button>
      }
    >
      These people verified their email and can’t sign in until an administrator approves them.
    </AuthAlert>
  );
}
