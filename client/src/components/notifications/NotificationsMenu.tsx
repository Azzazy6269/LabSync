import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, CheckCheck, TriangleAlert } from 'lucide-react';
import { NotificationItemRow } from '@/components/notifications/NotificationItemRow';
import { ListMessage } from '@/components/shared/ListMessage';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuth } from '@/hooks/useAuth';
import { getNotificationRoute, useNotifications } from '@/hooks/useNotifications';
import { cn } from '@/lib/utils';
import type { NotificationItem } from '@/types/notification.types';

type FilterTab = 'all' | 'unread';

export function NotificationsMenu() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<FilterTab>('all');
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  const {
    notifications,
    unreadCount,
    isLoading,
    isError,
    markAsRead,
    isMarkingOne,
    markAllAsRead,
    isMarkingAll,
  } = useNotifications({
    page: 1,
    limit: 15,
    unreadOnly: tab === 'unread' ? true : undefined,
  });

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const handleSelectNotification = (item: NotificationItem) => {
    if (!item.isRead) {
      void markAsRead(item.id);
    }

    setOpen(false);

    const targetPath = getNotificationRoute(item, user?.role);
    if (targetPath) {
      navigate(targetPath);
    }
  };

  const renderBody = () => {
    if (isLoading) {
      return (
        <div className="divide-y" aria-busy="true" aria-label="Loading notifications">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="flex items-start gap-3 px-4 py-3">
              <Skeleton className="size-9 shrink-0 rounded-lg" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3.5 w-3/4" />
                <Skeleton className="h-3 w-full" />
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (isError) {
      return (
        <ListMessage
          icon={TriangleAlert}
          tone="danger"
          title="Could not load notifications"
          description="Please try again in a moment."
        />
      );
    }

    if (notifications.length === 0) {
      return (
        <ListMessage
          icon={Bell}
          title={tab === 'unread' ? 'No unread notifications' : 'No notifications yet'}
          description={
            tab === 'unread'
              ? 'You are all caught up.'
              : 'Updates about your research assignments and reviews will appear here.'
          }
        />
      );
    }

    return notifications.map((notification) => (
      <NotificationItemRow
        key={notification.id}
        notification={notification}
        disabled={isMarkingOne || isMarkingAll}
        onSelect={handleSelectNotification}
        onMarkAsRead={(id) => void markAsRead(id)}
      />
    ));
  };

  return (
    <div ref={containerRef} className="relative">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={
          unreadCount > 0 ? `Notifications (${unreadCount} unread)` : 'Notifications'
        }
        className="relative"
      >
        <Bell className="size-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold leading-none text-primary-foreground">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </Button>

      {open && (
        <div
          role="dialog"
          aria-label="Notifications"
          className="absolute right-0 mt-2 w-[calc(100vw-2rem)] max-w-96 overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-lg sm:w-96"
        >
          <div className="flex items-center justify-between gap-2 border-b px-4 py-3">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold">Notifications</h2>
              {unreadCount > 0 && (
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                  {unreadCount} new
                </span>
              )}
            </div>

            {unreadCount > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={isMarkingAll}
                onClick={() => void markAllAsRead()}
                className="h-7 px-2 text-xs"
              >
                <CheckCheck className="size-3.5" />
                Mark all read
              </Button>
            )}
          </div>

          <div className="flex items-center gap-1 border-b bg-muted/30 px-4 py-1.5">
            {(['all', 'unread'] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTab(item)}
                className={cn(
                  'rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors',
                  tab === item
                    ? 'bg-background text-foreground shadow-xs'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="max-h-96 overflow-y-auto">{renderBody()}</div>
        </div>
      )}
    </div>
  );
}