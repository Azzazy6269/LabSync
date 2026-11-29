import { cn } from '@/lib/utils';
import { getPasswordStrength } from '@/utils/auth.utils';

const BAR_COLORS = ['', 'bg-destructive', 'bg-amber-500', 'bg-lime-500', 'bg-emerald-500'];

export function PasswordStrengthMeter({ value }: { value: string }) {
  const { score, label } = getPasswordStrength(value);
  if (score === 0) return null;

  return (
    <div className="flex items-center gap-3" role="status">
      <div className="flex flex-1 gap-1" aria-hidden="true">
        {[1, 2, 3, 4].map((level) => (
          <span
            key={level}
            className={cn(
              'h-1.5 flex-1 rounded-full bg-muted transition-colors',
              level <= score && BAR_COLORS[score]
            )}
          />
        ))}
      </div>
      <span className="w-12 text-right text-xs font-medium text-muted-foreground">
        <span className="sr-only">Password strength: </span>
        {label}
      </span>
    </div>
  );
}
