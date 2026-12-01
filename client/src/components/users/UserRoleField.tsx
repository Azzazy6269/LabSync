import type { Control } from 'react-hook-form';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ROLE_META } from '@/constants/auth.constants';
import { EDITABLE_ROLES } from '@/constants/users.constants';
import { cn } from '@/lib/utils';
import type { UpdateUserByIdInput } from '@/schemas/users.schema';

export function UserRoleField({ control }: { control: Control<UpdateUserByIdInput> }) {
  return (
    <FormField
      control={control}
      name="role"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Role</FormLabel>
          <FormControl>
            <RadioGroup
              value={field.value ?? ''}
              onValueChange={field.onChange}
              className="grid gap-2"
            >
              {EDITABLE_ROLES.map((role) => {
                const selected = field.value === role;
                return (
                  <label
                    key={role}
                    htmlFor={`edit-role-${role}`}
                    className={cn(
                      'flex cursor-pointer items-start gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50',
                      selected && 'border-primary bg-primary/5'
                    )}
                  >
                    <RadioGroupItem id={`edit-role-${role}`} value={role} className="mt-0.5" />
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
