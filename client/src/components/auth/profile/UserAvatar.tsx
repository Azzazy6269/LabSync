import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { getInitials } from '@/utils/auth.utils';

const SIZES = {
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  xl: 'size-20 text-2xl',
};

interface UserAvatarProps {
  name: string;
  size?: keyof typeof SIZES;
  className?: string;
}

export function UserAvatar({ name, size = 'md', className }: UserAvatarProps) {
  return (
    <Avatar className={cn(SIZES[size], className)}>
      <AvatarFallback className="bg-primary/10 font-semibold text-primary">
        {getInitials(name)}
      </AvatarFallback>
    </Avatar>
  );
}
