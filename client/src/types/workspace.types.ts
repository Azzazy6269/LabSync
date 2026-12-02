import type { UserRole } from './auth.types';
import type { DocumentType, ProjectStatus } from './projects.types';

export interface WorkspaceParticipant {
  id: string;
  fullName: string;
  email: string;
  jobTitle: string;
  role: UserRole;
}

export interface WorkspaceDocumentSummary {
  id: string;
  title: string;
  fileUrl: string;
  version: number;
  createdAt: string;
  uploadedBy: {
    id: string;
    fullName: string;
    role: UserRole;
  };
}

export interface WorkspaceOverview {
  project: {
    id: string;
    title: string;
    description: string;
    field: string;
    status: ProjectStatus;
  };
  researcher: WorkspaceParticipant;
  supervisor: WorkspaceParticipant | null;
  stats: {
    totalMessages: number;
    totalDrafts: number;
    hasFinalPaper: boolean;
  };
  latestFinalPaper: WorkspaceDocumentSummary | null;
}

export interface WorkspaceMessageAttachment {
  id: string;
  title: string;
  fileUrl: string;
  docType: DocumentType;
  version: number;
  createdAt: string;
}

export interface WorkspaceMessage {
  id: string;
  projectId: string;
  userId: string;
  content: string | null;
  attachmentId: string | null;
  createdAt: string;
  updatedAt?: string;
  user: {
    id: string;
    fullName: string;
    role: UserRole;
    email: string;
    jobTitle: string;
  };
  attachment: WorkspaceMessageAttachment | null;
}

export interface GetMessagesParams {
  limit?: number;
  before?: string;
  after?: string;
}

export interface MessagesPagination {
  limit: number;
  count: number;
  hasMore: boolean;
  oldestCursor: string | null;
  newestCursor: string | null;
}

export interface SharedDraftDocument {
  id: string;
  title: string;
  fileUrl: string;
  docType: 'DRAFT_PAPER';
  version: number;
  createdAt: string;
  uploadedBy: {
    id: string;
    fullName: string;
    role: UserRole;
    email: string;
  };
}

export interface FinalPaperDocument {
  id: string;
  title: string;
  fileUrl: string;
  docType: 'FINAL_PAPER';
  version: number;
  createdAt: string;
  uploadedBy: {
    id: string;
    fullName: string;
    role: UserRole;
    email: string;
  };
}

export interface LatestFinalPaperData {
  projectStatus: ProjectStatus;
  finalPaper: FinalPaperDocument | null;
}

// ================= API Responses =================

export interface GetWorkspaceOverviewResponse {
  success: boolean;
  data: WorkspaceOverview;
}

export interface GetMessagesResponse {
  success: boolean;
  count: number;
  pagination: MessagesPagination;
  data: WorkspaceMessage[];
}

export interface WorkspaceMessageMutationResponse {
  success: boolean;
  message: string;
  data: WorkspaceMessage;
}

export interface DeleteMessageResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
  };
}

export interface GetSharedDraftsResponse {
  success: boolean;
  count: number;
  data: SharedDraftDocument[];
}

export interface GetLatestFinalPaperResponse {
  success: boolean;
  data: LatestFinalPaperData;
}