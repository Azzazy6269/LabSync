import { useState } from 'react';
import { LoaderCircle, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useCountdown } from '@/hooks/useCountdown';
import { getErrorMessage } from '@/hooks/useAuth';
import { OTP_RESEND_SECONDS } from '@/constants/auth.constants';
import { formatCountdown } from '@/utils/auth.utils';

interface ResendCodeButtonProps {
  onResend: () => Promise<{ message?: string } | void>;
  disabled?: boolean;
  cooldownSeconds?: number;
  /** Start in cool-down mode because a code was just sent. */
  startCoolingDown?: boolean;
}

export function ResendCodeButton({
  onResend,
  disabled = false,
  cooldownSeconds = OTP_RESEND_SECONDS,
  startCoolingDown = true,
}: ResendCodeButtonProps) {
  const [isSending, setIsSending] = useState(false);
  const { secondsLeft, isRunning, restart } = useCountdown(
    startCoolingDown ? cooldownSeconds : 0
  );

  const handleClick = async () => {
    setIsSending(true);
    try {
      const response = await onResend();
      toast.success((response && response.message) || 'A new code is on its way.');
      restart(cooldownSeconds);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={handleClick}
      disabled={disabled || isRunning || isSending}
      className="text-muted-foreground"
    >
      {isSending ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
      {isRunning ? `Resend code in ${formatCountdown(secondsLeft)}` : 'Resend code'}
    </Button>
  );
}
