import { useMemo } from 'react';
import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { workspaceApi } from '../api/workspace.api';
import { projectKeys } from './useProjects';
import type {
  EditMessageInput,
  SendMessageInput,
} from '../schemas/workspace.schema';

export const workspaceKeys = {
  all: ['workspace'] as const,
  project: (projectId: string) => [...workspaceKeys.all, projectId] as const,
  overview: (projectId: string) =>
    [...workspaceKeys.project(projectId), 'overview'] as const,
  messages: (projectId: string, limit?: number) =>
    [...workspaceKeys.project(projectId), 'messages', { limit }] as const,
  drafts: (projectId: string) =>
    [...workspaceKeys.project(projectId), 'drafts'] as const,
  finalPaper: (projectId: string) =>
    [...workspaceKeys.project(projectId), 'final-paper'] as const,
};

export const useWorkspaceOverview = (projectId: string | undefined) => {
  return useQuery({
    queryKey: workspaceKeys.overview(projectId ?? ''),
    queryFn: async () => {
      const res = await workspaceApi.getOverview(projectId!);
      return res.data;
    },
    enabled: Boolean(projectId),
    staleTime: 1000 * 60 * 2,
  });
};

export const useWorkspaceMessages = (
  projectId: string | undefined,
  limit = 30
) => {
  const query = useInfiniteQuery({
    queryKey: workspaceKeys.messages(projectId ?? '', limit),
    queryFn: ({ pageParam }) =>
      workspaceApi.getMessages(projectId!, {
        limit,
        before: pageParam,
      }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) =>
      lastPage.pagination.hasMore
        ? (lastPage.pagination.oldestCursor ?? undefined)
        : undefined,
    enabled: Boolean(projectId),
  });

  const messages = useMemo(() => {
    if (!query.data?.pages) return [];
    return [...query.data.pages].reverse().flatMap((page) => page.data);
  }, [query.data?.pages]);

  return {
    ...query,
    messages,
  };
};

export const useSendMessage = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: SendMessageInput) =>
      workspaceApi.sendMessage(projectId, payload),
    onSuccess: (_res, variables) => {
      queryClient.invalidateQueries({
        queryKey: [...workspaceKeys.project(projectId), 'messages'],
      });
      queryClient.invalidateQueries({
        queryKey: workspaceKeys.overview(projectId),
      });

      if (variables.attachment) {
        queryClient.invalidateQueries({
          queryKey: workspaceKeys.drafts(projectId),
        });
        queryClient.invalidateQueries({
          queryKey: projectKeys.detail(projectId),
        });
      }
    },
  });
};

export const useEditMessage = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      messageId,
      payload,
    }: {
      messageId: string;
      payload: EditMessageInput;
    }) => workspaceApi.editMessage(projectId, messageId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [...workspaceKeys.project(projectId), 'messages'],
      });
    },
  });
};

export const useDeleteMessage = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (messageId: string) =>
      workspaceApi.deleteMessage(projectId, messageId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [...workspaceKeys.project(projectId), 'messages'],
      });
      queryClient.invalidateQueries({
        queryKey: workspaceKeys.overview(projectId),
      });
      queryClient.invalidateQueries({
        queryKey: workspaceKeys.drafts(projectId),
      });
    },
  });
};

export const useSharedDrafts = (projectId: string | undefined) => {
  return useQuery({
    queryKey: workspaceKeys.drafts(projectId ?? ''),
    queryFn: async () => {
      const res = await workspaceApi.getSharedDrafts(projectId!);
      return res.data;
    },
    enabled: Boolean(projectId),
    staleTime: 1000 * 60 * 2,
  });
};

export const useLatestFinalPaper = (projectId: string | undefined) => {
  return useQuery({
    queryKey: workspaceKeys.finalPaper(projectId ?? ''),
    queryFn: async () => {
      const res = await workspaceApi.getLatestFinalPaper(projectId!);
      return res.data;
    },
    enabled: Boolean(projectId),
    staleTime: 1000 * 60 * 2,
  });
};

export const useDownloadDocument = (projectId: string) => {
  return useMutation({
    mutationFn: ({
      documentId,
      fallbackFileName,
    }: {
      documentId: string;
      fallbackFileName?: string;
    }) =>
      workspaceApi.downloadDocument(projectId, documentId, fallbackFileName),
  });
};