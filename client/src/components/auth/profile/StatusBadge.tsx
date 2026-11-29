import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { STATUS_META, TONE_CLASSES } from '@/constants/auth.constants';
import type { UserStatus } from '@/types/auth.types';

export function StatusBadge({ status }: { status: UserStatus }) {
  const meta = STATUS_META[status];

  return (
    <Badge variant="outline" className={cn('gap-1.5', TONE_CLASSES[meta.tone])}>
      <span className="size-1.5 rounded-full bg-current" />
      {meta.label}
    </Badge>
  );
}
