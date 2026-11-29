import { Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { User } from '@/types/auth.types';
import { RoleBadge } from './RoleBadge';
import { StatusBadge } from './StatusBadge';
import { UserAvatar } from './UserAvatar';

interface ProfileHeaderProps {
  user: User;
  onEdit: () => void;
}

export function ProfileHeader({ user, onEdit }: ProfileHeaderProps) {
  return (
    <Card className="p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* User Details */}
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              {user.fullName}
            </h1>
            <RoleBadge role={user.role} />
            <StatusBadge status={user.status} />
          </div>

          {user.jobTitle && (
            <p className="text-sm text-muted-foreground">
              {user.jobTitle}
            </p>
          )}
        </div>

        {/* Action Button */}
        <Button 
          variant="outline" 
          size="sm" 
          onClick={onEdit} 
          className="w-fit shrink-0 gap-2"
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit profile
        </Button>
      </div>
    </Card>
  );
}