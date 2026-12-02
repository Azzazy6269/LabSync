import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { projectsApi } from '../api/projects.api';
import type { GetAllProjectsParams } from '../types/projects.types';
import type {
  AdminAssignSupervisorInput,
  AdminRejectInput,
  FinalApprovalInput,
  RequestChangesInput,
  SubmitFinalPaperInput,
  SubmitProposalInput,
  SupervisorAcknowledgeInput,
} from '../schemas/projects.schema';

export const projectKeys = {
  all: ['projects'] as const,
  lists: () => [...projectKeys.all, 'list'] as const,
  list: (params?: GetAllProjectsParams) =>
    [...projectKeys.lists(), params ?? {}] as const,
  details: () => [...projectKeys.all, 'detail'] as const,
  detail: (id: string) => [...projectKeys.details(), id] as const,
};

export const useProjects = (params?: GetAllProjectsParams) => {
  return useQuery({
    queryKey: projectKeys.list(params),
    queryFn: () => projectsApi.getAll(params),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60 * 2,
  });
};

export const useProject = (id: string | undefined) => {
  return useQuery({
    queryKey: projectKeys.detail(id ?? ''),
    queryFn: async () => {
      const res = await projectsApi.getById(id!);
      return res.data;
    },
    enabled: Boolean(id),
    staleTime: 1000 * 60 * 2,
  });
};

export const useSubmitProposal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: SubmitProposalInput) =>
      projectsApi.submitProposal(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
    },
  });
};

export const useAdminAssignSupervisor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: AdminAssignSupervisorInput;
    }) => projectsApi.adminAssignSupervisor(id, payload),
    onSuccess: (_res, { id }) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
    },
  });
};

export const useSupervisorAcknowledge = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: SupervisorAcknowledgeInput;
    }) => projectsApi.supervisorAcknowledge(id, payload),
    onSuccess: (_res, { id }) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
    },
  });
};

export const useSubmitFinalPaper = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: SubmitFinalPaperInput;
    }) => projectsApi.submitFinalPaper(id, payload),
    onSuccess: (_res, { id }) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
    },
  });
};

export const useFinalApproval = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: FinalApprovalInput;
    }) => projectsApi.finalApproval(id, payload),
    onSuccess: (_res, { id }) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
    },
  });
};

export const useAdminReject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: AdminRejectInput;
    }) => projectsApi.adminReject(id, payload),
    onSuccess: (_res, { id }) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
    },
  });
};

export const useRequestChanges = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: RequestChangesInput;
    }) => projectsApi.requestChanges(id, payload),
    onSuccess: (_res, { id }) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
    },
  });
};