import { ROLE_LABELS } from '@/constants/users.constants';
import { cn } from '@/lib/utils';
import type { UserRole } from '@/types/auth.types';

const DOT_CLASSES: Record<UserRole, string> = {
  ADMIN: 'bg-violet-500',
  SUPERVISOR: 'bg-sky-500',
  RESEARCHER: 'bg-teal-500',
  MEMBER: 'bg-slate-400',
};

export function UserRoleTag({ role }: { role: UserRole }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm">
      <span className={cn('size-2 shrink-0 rounded-full', DOT_CLASSES[role])} aria-hidden="true" />
      {ROLE_LABELS[role]}
    </span>
  );
}
