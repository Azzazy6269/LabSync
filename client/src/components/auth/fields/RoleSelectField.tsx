import type { Control } from 'react-hook-form';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import { ROLE_META, SIGNUP_ROLES } from '@/constants/auth.constants';
import type { SignUpInput } from '@/schemas/auth.schema';

export function RoleSelectField({ control }: { control: Control<SignUpInput> }) {
  return (
    <FormField
      control={control}
      name="role"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Your role in the lab</FormLabel>
          <FormControl>
            <RadioGroup
              value={field.value}
              onValueChange={field.onChange}
              className="grid gap-3"
            >
              {SIGNUP_ROLES.map((role) => {
                const selected = field.value === role;
                return (
                  <label
                    key={role}
                    htmlFor={`role-${role}`}
                    className={cn(
                      'flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50',
                      selected && 'border-primary bg-primary/5'
                    )}
                  >
                    <RadioGroupItem id={`role-${role}`} value={role} className="mt-0.5" />
                    <span className="space-y-0.5">
                      <span className="block text-sm font-medium">{ROLE_META[role].label}</span>
                      <span className="block text-xs text-muted-foreground">
                        {ROLE_META[role].description}
                      </span>
                    </span>
                  </label>
                );
              })}
            </RadioGroup>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
