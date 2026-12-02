import { Lock, ShieldCheck } from 'lucide-react';
import { ROLE_META } from '@/constants/auth.constants';

/** The role is fixed on this form, so it is shown instead of offered. */
export function AdminRoleNotice() {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-primary/30 bg-primary/5 p-3">
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
        <ShieldCheck className="size-4" />
      </span>
      <div className="flex-1 space-y-0.5">
        <p className="text-sm font-medium">{ROLE_META.ADMIN.label}</p>
        <p className="text-xs text-muted-foreground">{ROLE_META.ADMIN.description}</p>
      </div>
      <Lock className="mt-1 size-4 shrink-0 text-muted-foreground" aria-label="Role is fixed" />
    </div>
  );
}
