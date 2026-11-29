import type { Control, FieldPath, FieldValues } from 'react-hook-form';
import { REGEXP_ONLY_DIGITS } from 'input-otp';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from '@/components/ui/input-otp';
import { OTP_LENGTH } from '@/constants/auth.constants';

interface OtpFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label?: string;
  disabled?: boolean;
  autoFocus?: boolean;
  /** Called once all digits are entered. */
  onComplete?: () => void;
}

const SLOT_CLASS = 'h-12 w-11 text-lg sm:h-14 sm:w-12';

export function OtpField<T extends FieldValues>({
  control,
  name,
  label = 'Verification code',
  disabled,
  autoFocus,
  onComplete,
}: OtpFieldProps<T>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex flex-col items-center">
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <InputOTP
              maxLength={OTP_LENGTH}
              pattern={REGEXP_ONLY_DIGITS}
              value={String(field.value ?? '')}
              onChange={field.onChange}
              onBlur={field.onBlur}
              onComplete={onComplete}
              disabled={disabled}
              autoFocus={autoFocus}
              containerClassName="justify-center"
            >
              <InputOTPGroup>
                {[0, 1, 2].map((index) => (
                  <InputOTPSlot key={index} index={index} className={SLOT_CLASS} />
                ))}
              </InputOTPGroup>
              <InputOTPSeparator />
              <InputOTPGroup>
                {[3, 4, 5].map((index) => (
                  <InputOTPSlot key={index} index={index} className={SLOT_CLASS} />
                ))}
              </InputOTPGroup>
            </InputOTP>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
