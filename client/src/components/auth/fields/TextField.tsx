import type { InputHTMLAttributes, ReactNode } from 'react';
import type { Control, FieldPath, FieldValues } from 'react-hook-form';
import type { LucideIcon } from 'lucide-react';
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface TextFieldProps<T extends FieldValues>
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'name' | 'defaultValue' | 'form'> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  icon?: LucideIcon;
  description?: ReactNode;
  /** Rendered on the right side of the label row, e.g. a "Forgot password?" link. */
  labelAction?: ReactNode;
  /** Strips every non-digit character as the user types (phone, national ID). */
  digitsOnly?: boolean;
}

export function TextField<T extends FieldValues>({
  control,
  name,
  label,
  icon: Icon,
  description,
  labelAction,
  digitsOnly = false,
  className,
  ...inputProps
}: TextFieldProps<T>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <div className="flex items-center justify-between gap-2">
            <FormLabel>{label}</FormLabel>
            {labelAction}
          </div>
          <div className="relative">
            {Icon && (
              <Icon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            )}
            <FormControl>
              <Input
                {...inputProps}
                {...field}
                value={String(field.value ?? '')}
                onChange={(event) =>
                  field.onChange(
                    digitsOnly ? event.target.value.replace(/\D/g, '') : event.target.value
                  )
                }
                className={cn(Icon && 'pl-9', className)}
              />
            </FormControl>
          </div>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
