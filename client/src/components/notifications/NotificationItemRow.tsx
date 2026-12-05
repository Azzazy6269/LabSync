import type { MouseEvent } from 'react';
import {
  Check,
  CircleCheckBig,
  CircleX,
  FileCheck2,
  FlaskConical,
  FolderKanban,
  RotateCcw,
  type LucideIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { NotificationItem, NotificationType } from '@/types/notification.types';

interface NotificationItemRowProps {
  notification: NotificationItem;
  onSelect: (notification: NotificationItem) => void;
  onMarkAsRead: (id: string) => void;
  disabled?: boolean;
}

const TYPE_META: Record<NotificationType, { icon: LucideIcon; className: string }> = {
  PROJECT_ASSIGNED: {
    icon: FolderKanban,
    className: 'border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-400',
  },
  FINAL_PAPER_SUBMITTED: {
    icon: FileCheck2,
    className: 'border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-400',
  },
  PROJECT_PUBLISHED: {
    icon: CircleCheckBig,
    className: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  },
  REVISION_REQUESTED: {
    icon: RotateCcw,
    className: 'border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-400',
  },
  PROJECT_REJECTED: {
    icon: CircleX,
    className: 'border-destructive/25 bg-destructive/10 text-destructive',
  },
};

function formatRelativeTime(iso: string): string {
  const diffSeconds = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (diffSeconds < 60) return 'Just now';

  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes}m ago`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d ago`;

  return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export function NotificationItemRow({
  notification,
  onSelect,
  onMarkAsRead,
  disabled = false,
}: NotificationItemRowProps) {
  const { icon: Icon, className: iconTone } = TYPE_META[notification.type];

  const handleMarkOne = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onMarkAsRead(notification.id);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(notification)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect(notification);
        }
      }}
      className={cn(
        'group flex cursor-pointer items-start gap-3 border-b px-4 py-3 text-left transition-colors last:border-b-0 hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:outline-none',
        !notification.isRead && 'bg-primary/[0.03]'
      )}
    >
      <div
        className={cn(
          'mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border',
          iconTone
        )}
      >
        <Icon className="size-4" />
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-start justify-between gap-2">
          <p
            dir="auto"
            className={cn(
              'line-clamp-1 text-sm leading-snug',
              !notification.isRead
                ? 'font-semibold text-foreground'
                : 'font-medium text-foreground/90'
            )}
          >
            {notification.title}
          </p>
          <span className="shrink-0 text-[11px] text-muted-foreground">
            {formatRelativeTime(notification.createdAt)}
          </span>
        </div>

        <p dir="auto" className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {notification.message}
        </p>

        {notification.project?.title && (
          <div className="flex items-center gap-1 pt-0.5 text-[11px] font-medium text-muted-foreground">
            <FlaskConical className="size-3 shrink-0" />
            <span dir="auto" className="truncate">
              {notification.project.title}
            </span>
          </div>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-1 self-center">
        {!notification.isRead && (
          <>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              disabled={disabled}
              onClick={handleMarkOne}
              aria-label="Mark notification as read"
              title="Mark as read"
              className="size-7 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
            >
              <Check className="size-3.5" />
            </Button>
            <span className="size-2 rounded-full bg-primary" aria-label="Unread" />
          </>
        )}
      </div>
    </div>
  );
}