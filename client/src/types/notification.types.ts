export type NotificationType =
  | 'PROJECT_ASSIGNED'
  | 'FINAL_PAPER_SUBMITTED'
  | 'PROJECT_PUBLISHED'
  | 'REVISION_REQUESTED'
  | 'PROJECT_REJECTED';

export interface NotificationProjectSummary {
  id: string;
  title: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  projectId: string | null;
  project?: NotificationProjectSummary | null;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface GetNotificationsParams {
  page?: number;
  limit?: number;
  unreadOnly?: boolean;
}

export interface GetNotificationsResponse {
  success: boolean;
  unreadCount: number;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  data: NotificationItem[];
}

export interface MarkAllReadResponse {
  success: boolean;
  message: string;
  updatedCount: number;
}

export interface MarkOneReadResponse {
  success: boolean;
  message: string;
  data: NotificationItem;
}