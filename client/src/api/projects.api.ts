import { api } from './axios';
import type {
  AdminAssignSupervisorData,
  AdminRejectData,
  FinalApprovalData,
  GetAllProjectsParams,
  GetAllProjectsResponse,
  GetProjectByIdResponse,
  ProjectMutationResponse,
  RequestChangesData,
  SubmitFinalPaperData,
  SubmitProposalData,
  SupervisorAcknowledgeData,
} from '../types/projects.types';
import type {
  AdminAssignSupervisorInput,
  AdminRejectInput,
  FinalApprovalInput,
  RequestChangesInput,
  SubmitFinalPaperInput,
  SubmitProposalInput,
  SupervisorAcknowledgeInput,
} from '../schemas/projects.schema';

const cleanParams = (
  params?: GetAllProjectsParams
): Record<string, string | number> => {
  if (!params) return {};

  const cleaned: Record<string, string | number> = {};
  (
    Object.entries(params) as [
      keyof GetAllProjectsParams,
      string | number | undefined,
    ][]
  ).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      cleaned[key] = typeof value === 'string' ? value.trim() : value;
    }
  });

  return cleaned;
};

export const projectsApi = {
  // 1. Submit New Proposal (Multipart FormData)
  // restricted to RESEARCHER
  submitProposal: async (
    payload: SubmitProposalInput
  ): Promise<ProjectMutationResponse<SubmitProposalData>> => {
    const formData = new FormData();
    formData.append('title', payload.title.trim());
    formData.append('description', payload.description.trim());
    formData.append('field', payload.field.trim());
    formData.append('universityApprovalDoc', payload.universityApprovalDoc);
    formData.append('feeReceiptDoc', payload.feeReceiptDoc);

    const { data } = await api.post<ProjectMutationResponse<SubmitProposalData>>(
      '/projects',
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 120000,
      }
    );
    return data;
  },

  // 2. Get All Projects (Filtered & Paginated)
  // restricted to all roles
  getAll: async (
    params?: GetAllProjectsParams
  ): Promise<GetAllProjectsResponse> => {
    const { data } = await api.get<GetAllProjectsResponse>('/projects', {
      params: cleanParams(params),
    });
    return data;
  },

  // 3. Get Project Details By ID
  // restricted to all roles
  getById: async (id: string): Promise<GetProjectByIdResponse> => {
    const { data } = await api.get<GetProjectByIdResponse>(`/projects/${id}`);
    return data;
  },

  // 4. Admin Assign Supervisor
  // restricted to 'ADMIN'
  adminAssignSupervisor: async (
    id: string,
    payload: AdminAssignSupervisorInput
  ): Promise<ProjectMutationResponse<AdminAssignSupervisorData>> => {
    const { data } = await api.patch<
      ProjectMutationResponse<AdminAssignSupervisorData>
    >(`/projects/${id}/admin-assign`, payload);
    return data;
  },

  // 5. Supervisor Acknowledge (ACCEPT / REJECT)
  // restricted to 'SUPERVISOR'
  supervisorAcknowledge: async (
    id: string,
    payload: SupervisorAcknowledgeInput
  ): Promise<ProjectMutationResponse<SupervisorAcknowledgeData>> => {
    const { data } = await api.patch<
      ProjectMutationResponse<SupervisorAcknowledgeData>
    >(`/projects/${id}/supervisor-acknowledge`, payload);
    return data;
  },

  // 6. Submit Final Paper (Multipart FormData)
  // restricted to 'RESEARCHER'
  submitFinalPaper: async (
    id: string,
    payload: SubmitFinalPaperInput
  ): Promise<ProjectMutationResponse<SubmitFinalPaperData>> => {
    const formData = new FormData();
    formData.append('finalPaperDoc', payload.finalPaperDoc);
    if (payload.title && payload.title.trim()) {
      formData.append('title', payload.title.trim());
    }

    const { data } = await api.post<
      ProjectMutationResponse<SubmitFinalPaperData>
    >(`/projects/${id}/submit-final`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },

  // 7. Supervisor Final Approval
  // restricted to 'SUPERVISOR'
  finalApproval: async (
    id: string,
    payload: FinalApprovalInput
  ): Promise<ProjectMutationResponse<FinalApprovalData>> => {
    const { data } = await api.patch<
      ProjectMutationResponse<FinalApprovalData>
    >(`/projects/${id}/final-approval`, payload);
    return data;
  },

  // 8. Admin Reject Proposal
  // restricted to 'ADMIN'
  adminReject: async (
    id: string,
    payload: AdminRejectInput
  ): Promise<ProjectMutationResponse<AdminRejectData>> => {
    const { data } = await api.patch<ProjectMutationResponse<AdminRejectData>>(
      `/projects/${id}/admin-reject`,
      payload
    );
    return data;
  },

  // 9. Supervisor Request Changes
  // restricted to 'SUPERVISOR'
  requestChanges: async (
    id: string,
    payload: RequestChangesInput
  ): Promise<ProjectMutationResponse<RequestChangesData>> => {
    const { data } = await api.patch<
      ProjectMutationResponse<RequestChangesData>
    >(`/projects/${id}/request-changes`, payload);
    return data;
  },
};