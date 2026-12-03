import type { UserRole } from './auth.types';

export type ProjectStatus =
  | 'PENDING_SUPERVISOR_ACKNOWLEDGEMENT'
  | 'PENDING_ADMIN_APPROVAL'
  | 'IN_PROGRESS'
  | 'PENDING_FINAL_APPROVAL'
  | 'PUBLISHED'
  | 'REJECTED';

export type DocumentType =
  | 'UNIVERSITY_APPROVAL'
  | 'FEE_RECEIPT'
  | 'FINAL_PAPER'
  | string;

export interface ProjectDocument {
  id: string;
  docType: DocumentType;
  fileUrl: string;
  version?: number;
  title?: string;
  createdAt?: string;
}

export interface ProjectMessage {
  id: string;
  content: string;
  createdAt: string;
  user: {
    id: string;
    fullName: string;
    role: UserRole | 'MEMBER';
  };
  attachment?: {
    id: string;
    title: string;
    fileUrl: string;
    docType: DocumentType;
    version: number;
  } | null;
}

export interface ProjectListItem {
  id: string;
  title: string;
  field: string;
  status: ProjectStatus;
  createdAt: string;
  author: {
    fullName: string;
    email: string;
  };
  supervisor: {
    fullName: string;
    email: string;
  } | null;
}

export interface ProjectDetails {
  id: string;
  title: string;
  description: string;
  field: string;
  status: ProjectStatus;
  rejectionReason?: string | null;
  createdAt: string;
  updatedAt: string;
  author: {
    id: string;
    fullName: string;
    jobTitle: string;
    email: string;
  };
  supervisor: {
    id: string;
    fullName: string;
    jobTitle: string;
    email: string;
  } | null;
  documents: ProjectDocument[];
  messages: ProjectMessage[];
  comments?: ProjectMessage[];
}

export interface GetAllProjectsParams {
  page?: number;
  limit?: number;
  status?: ProjectStatus;
  search?: string;
  field?: string;
}

// ================= API Responses =================

export interface GetAllProjectsResponse {
  success: boolean;
  count: number;
  pagination: {
    page: number;
    limit: number;
    totalPages: number;
  };
  data: ProjectListItem[];
}

export interface GetProjectByIdResponse {
  success: boolean;
  data: ProjectDetails;
}

export interface ProjectMutationResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface SubmitProposalData {
  id: string;
  title: string;
  status: ProjectStatus;
  authorId: string;
  documents: Pick<ProjectDocument, 'id' | 'docType' | 'fileUrl'>[];
  createdAt: string;
}

export interface AdminAssignSupervisorData {
  id: string;
  status: ProjectStatus;
  supervisorId: string;
  updatedAt: string;
}

export interface SupervisorAcknowledgeData {
  id: string;
  status: ProjectStatus;
}

export interface SubmitFinalPaperData {
  id: string;
  status: ProjectStatus;
  document: Pick<ProjectDocument, 'id' | 'docType' | 'fileUrl' | 'version'>;
}

export interface FinalApprovalData {
  id: string;
  status: ProjectStatus;
  updatedAt: string;
}

export interface AdminRejectData {
  id: string;
  status: ProjectStatus;
  rejectionReason: string;
  updatedAt: string;
}

export interface RequestChangesData {
  id: string;
  status: ProjectStatus;
  feedback: string;
  updatedAt: string;
}