import { Check, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PASSWORD_REQUIREMENTS } from '@/utils/auth.utils';

/** Advisory checklist. The server only enforces the minimum length. */
export function PasswordRequirements({ value }: { value: string }) {
  return (
    <ul className="grid gap-1.5 rounded-lg border bg-muted/30 p-3 text-xs sm:grid-cols-2">
      {PASSWORD_REQUIREMENTS.map((requirement) => {
        const met = requirement.test(value);
        return (
          <li
            key={requirement.id}
            className={cn(
              'flex items-center gap-2',
              met ? 'text-foreground' : 'text-muted-foreground'
            )}
          >
            {met ? (
              <Check className="size-3.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Circle className="size-3.5" />
            )}
            {requirement.label}
          </li>
        );
      })}
    </ul>
  );
}
