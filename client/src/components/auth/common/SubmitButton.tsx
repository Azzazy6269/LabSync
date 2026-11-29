import type { ComponentProps } from 'react';
import { LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SubmitButtonProps extends Omit<ComponentProps<typeof Button>, 'type'> {
  isLoading?: boolean;
  loadingText?: string;
}

export function SubmitButton({
  isLoading = false,
  loadingText,
  children,
  disabled,
  ...props
}: SubmitButtonProps) {
  return (
    <Button type="submit" disabled={disabled || isLoading} {...props}>
      {isLoading && <LoaderCircle className="animate-spin" />}
      {isLoading && loadingText ? loadingText : children}
    </Button>
  );
}
