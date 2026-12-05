import {api} from './axios';
import type {
  GetNotificationsParams,
  GetNotificationsResponse,
  MarkAllReadResponse,
  MarkOneReadResponse,
} from '../types/notification.types';

export const notificationsApi = {
  getNotifications: async (
    params: GetNotificationsParams = {}
  ): Promise<GetNotificationsResponse> => {
    const { data } = await api.get<GetNotificationsResponse>('/notifications', {
      params,
    });
    return data;
  },

  markAsRead: async (id: string): Promise<MarkOneReadResponse> => {
    const { data } = await api.patch<MarkOneReadResponse>(
      `/notifications/${id}/read`
    );
    return data;
  },

  markAllAsRead: async (): Promise<MarkAllReadResponse> => {
    const { data } = await api.patch<MarkAllReadResponse>(
      '/notifications/read-all'
    );
    return data;
  },
};