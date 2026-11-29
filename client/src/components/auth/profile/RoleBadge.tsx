import { ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { ROLE_META } from '@/constants/auth.constants';
import type { UserRole } from '@/types/auth.types';

export function RoleBadge({ role }: { role: UserRole }) {
  return (
    <Badge variant="secondary" className="gap-1">
      <ShieldCheck className="size-3" />
      {ROLE_META[role].label}
    </Badge>
  );
}
