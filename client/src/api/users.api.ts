import { api } from './axios';
import type {
  GetAllUsersParams,
  GetAllUsersResponse,
  GetUserByIdResponse,
  UpdateUserResponse,
} from '../types/users.types';
import type {
  UpdateUserByIdInput,
  UpdateUserStatusInput,
} from '../schemas/users.schema';

const cleanParams = (params?: GetAllUsersParams): Record<string, string | number> => {
  if (!params) return {};

  const cleaned: Record<string, string | number> = {};
  (Object.entries(params) as [keyof GetAllUsersParams, string | number | undefined][]).forEach(
    ([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        cleaned[key] = typeof value === 'string' ? value.trim() : value;
      }
    }
  );

  return cleaned;
};

export const usersApi = {
  getAll: async (params?: GetAllUsersParams): Promise<GetAllUsersResponse> => {
    const { data } = await api.get<GetAllUsersResponse>('/users', {
      params: cleanParams(params),
    });
    return data;
  },

  getById: async (id: string): Promise<GetUserByIdResponse> => {
    const { data } = await api.get<GetUserByIdResponse>(`/users/${id}`);
    return data;
  },

  updateById: async (
    id: string,
    payload: UpdateUserByIdInput
  ): Promise<UpdateUserResponse> => {
    const { data } = await api.patch<UpdateUserResponse>(`/users/${id}`, payload);
    return data;
  },

  updateStatus: async (
    id: string,
    payload: UpdateUserStatusInput
  ): Promise<UpdateUserResponse> => {
    const { data } = await api.patch<UpdateUserResponse>(
      `/users/${id}/status`,
      payload
    );
    return data;
  },

  deleteById: async (id: string): Promise<{ message: string }> => {
    const { data } = await api.delete<{ message: string }>(`/users/${id}`);
    return data;
  },
};