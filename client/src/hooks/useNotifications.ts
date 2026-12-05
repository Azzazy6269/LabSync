import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { notificationsApi } from '../api/notifications.api';
import { ROUTES } from '../routes/paths';
import type { UserRole } from '../types/auth.types';
import type {
  GetNotificationsParams,
  NotificationItem,
} from '../types/notification.types';
import { useAuth } from './useAuth';

export const notificationKeys = {
  all: ['notifications'] as const,
  lists: () => [...notificationKeys.all, 'list'] as const,
  list: (params: GetNotificationsParams) =>
    [...notificationKeys.lists(), params] as const,
};

const buildProjectDetailsPath = (route: string, projectId: string): string =>
  /:[^/]+/.test(route) ? route.replace(/:[^/]+/, projectId) : `${route}/${projectId}`;

export const getNotificationRoute = (
  notification: NotificationItem,
  role?: UserRole | null
): string | null => {
  if (!notification.projectId || !role) return null;

  if (role === 'ADMIN') {
    return buildProjectDetailsPath(ROUTES.ADMIN_RESEARCH_DETAILS, notification.projectId);
  }
  if (role === 'SUPERVISOR') {
    return buildProjectDetailsPath(ROUTES.SUPERVISOR_REVIEW_DETAILS, notification.projectId);
  }
  if (role === 'RESEARCHER') {
    return buildProjectDetailsPath(ROUTES.RESEARCHER_RESEARCH_DETAILS, notification.projectId);
  }

  return null;
};

export const useNotifications = (
  params: GetNotificationsParams = { page: 1, limit: 15 }
) => {
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuth();

  const notificationsQuery = useQuery({
    queryKey: notificationKeys.list(params),
    queryFn: () => notificationsApi.getNotifications(params),
    enabled: isAuthenticated,
    refetchInterval: 30_000,
    refetchIntervalInBackground: false,
    staleTime: 15_000,
  });

  const markAsReadMutation = useMutation({
    mutationFn: (id: string) => notificationsApi.markAsRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: notificationKeys.all });
    },
  });

  const markAllAsReadMutation = useMutation({
    mutationFn: () => notificationsApi.markAllAsRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: notificationKeys.all });
    },
  });

  return {
    notifications: notificationsQuery.data?.data ?? [],
    unreadCount: notificationsQuery.data?.unreadCount ?? 0,
    pagination: notificationsQuery.data?.pagination,
    isLoading: notificationsQuery.isLoading,
    isError: notificationsQuery.isError,
    markAsRead: markAsReadMutation.mutateAsync,
    isMarkingOne: markAsReadMutation.isPending,
    markAllAsRead: markAllAsReadMutation.mutateAsync,
    isMarkingAll: markAllAsReadMutation.isPending,
  };
};