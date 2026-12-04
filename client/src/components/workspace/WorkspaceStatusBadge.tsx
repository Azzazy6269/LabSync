import { PROJECT_STATUS_META } from '@/constants/projects.constants';
import { cn } from '@/lib/utils';
import type { ProjectStatus } from '@/types/projects.types';

export function WorkspaceStatusBadge({ status, className }: { status: ProjectStatus; className?: string }) {
  const meta = PROJECT_STATUS_META[status];
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
        meta.className,
        className
      )}
    >
      {meta.label}
    </span>
  );
}
