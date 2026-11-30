import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { usersApi } from '../api/users.api';
import { authKeys } from './useAuth';
import type { GetAllUsersParams, UserItem } from '../types/users.types';
import type {
  UpdateUserByIdInput,
  UpdateUserStatusInput,
} from '../schemas/users.schema';

export const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (params?: GetAllUsersParams) => [...userKeys.lists(), params ?? {}] as const,
  details: () => [...userKeys.all, 'detail'] as const,
  detail: (id: string) => [...userKeys.details(), id] as const,
};

export const useUsers = (params?: GetAllUsersParams) => {
  return useQuery({
    queryKey: userKeys.list(params),
    queryFn: async () => {
      const res = await usersApi.getAll(params);
      return res.data; // { users, count, NumOfPages }
    },
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60 * 2,
  });
};


export const useUser = (id: string | undefined) => {
  return useQuery({
    queryKey: userKeys.detail(id ?? ''),
    queryFn: async () => {
      const res = await usersApi.getById(id!);
      return res.data.user;
    },
    enabled: Boolean(id),
    staleTime: 1000 * 60 * 5,
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateUserByIdInput }) =>
      usersApi.updateById(id, payload),
    onSuccess: (res, { id }) => {
      queryClient.setQueryData(userKeys.detail(id), res.data.user);
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });

      // لو الـ Admin عدّل بياناته الشخصية، نحدّث كاش البروفايل أيضاً
      const currentProfile = queryClient.getQueryData<UserItem>(authKeys.profile());
      if (currentProfile?.id === id) {
        queryClient.setQueryData(authKeys.profile(), res.data.user);
      }
    },
  });
};

// APPROVED / REJECTED / SUSPENDED / PENDING_ADMIN_APPROVAL
export const useUpdateUserStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateUserStatusInput;
    }) => usersApi.updateStatus(id, payload),
    onSuccess: (res, { id }) => {
      queryClient.setQueryData(userKeys.detail(id), res.data.user);
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
    },
  });
};

export const useDeleteUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => usersApi.deleteById(id),
    onSuccess: (_res, id) => {
      queryClient.removeQueries({ queryKey: userKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });
    },
  });
};