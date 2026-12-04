import { api } from './axios';
import type {
  DeleteMessageResponse,
  GetLatestFinalPaperResponse,
  GetMessagesParams,
  GetMessagesResponse,
  GetSharedDraftsResponse,
  GetWorkspaceOverviewResponse,
  WorkspaceMessageMutationResponse,
} from '../types/workspace.types';
import type {
  EditMessageInput,
  SendMessageInput,
} from '../schemas/workspace.schema';

const cleanParams = (
  params?: GetMessagesParams
): Record<string, string | number> => {
  if (!params) return {};

  const cleaned: Record<string, string | number> = {};
  (
    Object.entries(params) as [
      keyof GetMessagesParams,
      string | number | undefined,
    ][]
  ).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      cleaned[key] = typeof value === 'string' ? value.trim() : value;
    }
  });

  return cleaned;
};

const extractFileName = (
  contentDisposition?: string,
  fallback = 'document.pdf'
): string => {
  if (!contentDisposition) return fallback;

  const utf8Match = contentDisposition.match(/filename\*=UTF-8''([^;]+)/i);
  if (utf8Match?.[1]) {
    return decodeURIComponent(utf8Match[1]);
  }

  const standardMatch = contentDisposition.match(/filename="?([^";]+)"?/i);
  if (standardMatch?.[1]) {
    return standardMatch[1];
  }

  return fallback;
};


//restricted to 'SUPERVISOR', 'RESEARCHER'
export const workspaceApi = {
  // 1. Workspace Overview
  getOverview: async (
    projectId: string
  ): Promise<GetWorkspaceOverviewResponse> => {
    const { data } = await api.get<GetWorkspaceOverviewResponse>(
      `/projects/${projectId}/workspace`
    );
    return data;
  },

  // 2. Conversation Messages (Cursor-based pagination)
  getMessages: async (
    projectId: string,
    params?: GetMessagesParams
  ): Promise<GetMessagesResponse> => {
    const { data } = await api.get<GetMessagesResponse>(
      `/projects/${projectId}/workspace/messages`,
      {
        params: cleanParams(params),
      }
    );
    return data;
  },

  // 3. Send Message (Text and/or Draft Paper Attachment)
  sendMessage: async (
    projectId: string,
    payload: SendMessageInput
  ): Promise<WorkspaceMessageMutationResponse> => {
    const formData = new FormData();

    if (payload.content && payload.content.trim()) {
      formData.append('content', payload.content.trim());
    }
    if (payload.title && payload.title.trim()) {
      formData.append('title', payload.title.trim());
    }
    if (payload.attachment) {
      // The upload middleware (uploadWorkspaceAttachment) reads the file from the `draftDoc` field.
      formData.append('draftDoc', payload.attachment);
    }

    const { data } = await api.post<WorkspaceMessageMutationResponse>(
      `/projects/${projectId}/workspace/messages`,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      }
    );
    return data;
  },

  // 4. Edit Message
  editMessage: async (
    projectId: string,
    messageId: string,
    payload: EditMessageInput
  ): Promise<WorkspaceMessageMutationResponse> => {
    const { data } = await api.patch<WorkspaceMessageMutationResponse>(
      `/projects/${projectId}/workspace/messages/${messageId}`,
      payload
    );
    return data;
  },

  // 5. Delete Message
  deleteMessage: async (
    projectId: string,
    messageId: string
  ): Promise<DeleteMessageResponse> => {
    const { data } = await api.delete<DeleteMessageResponse>(
      `/projects/${projectId}/workspace/messages/${messageId}`
    );
    return data;
  },

  // 6. Shared Draft Documents
  getSharedDrafts: async (
    projectId: string
  ): Promise<GetSharedDraftsResponse> => {
    const { data } = await api.get<GetSharedDraftsResponse>(
      `/projects/${projectId}/workspace/documents/drafts`
    );
    return data;
  },

  // 7. Latest Final Paper
  getLatestFinalPaper: async (
    projectId: string
  ): Promise<GetLatestFinalPaperResponse> => {
    const { data } = await api.get<GetLatestFinalPaperResponse>(
      `/projects/${projectId}/workspace/documents/final`
    );
    return data;
  },

  // 8. Secure Document Download (Authenticated Blob Download)
  downloadDocument: async (
    projectId: string,
    documentId: string,
    fallbackFileName?: string
  ): Promise<void> => {
    const response = await api.get<Blob>(
      `/projects/${projectId}/workspace/documents/${documentId}/download`,
      {
        responseType: 'blob',
      }
    );

    const fileName = extractFileName(
      response.headers['content-disposition'],
      fallbackFileName
    );

    const blobUrl = window.URL.createObjectURL(response.data);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(blobUrl);
  },
};
