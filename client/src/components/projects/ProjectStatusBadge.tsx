import { Badge } from '@/components/ui/badge';
import { PROJECT_STATUS_META } from '@/constants/projects.constants';
import { cn } from '@/lib/utils';
import type { ProjectStatus } from '@/types/projects.types';

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  const meta = PROJECT_STATUS_META[status];

  return (
    <Badge variant="outline" className={cn('gap-1.5', meta.className)}>
      <span className="size-1.5 rounded-full bg-current" />
      {meta.label}
    </Badge>
  );
}
