import { useState } from 'react';
import { AxiosError } from 'axios';
import { toast } from 'sonner';
import { workspaceApi } from '@/api/workspace.api';
import type { ProjectDocument } from '@/types/projects.types';
import { getResearchErrorMessage } from '@/utils/projects.utils';

/** Download requests ask for a Blob, so the API error message arrives as a Blob too. */
const readDownloadError = async (error: unknown): Promise<string> => {
  if (error instanceof AxiosError && error.response?.data instanceof Blob) {
    try {
      const body = JSON.parse(await error.response.data.text()) as { message?: string };
      if (body.message) return getResearchErrorMessage(new Error(body.message));
    } catch {
      // Not JSON: fall back to the generic message below.
    }
  }
  return getResearchErrorMessage(error);
};

export function useDocumentDownload(projectId: string) {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const download = async (doc: ProjectDocument) => {
    setDownloadingId(doc.id);
    const title = doc.title || 'document';
    const fileName = title.toLowerCase().endsWith('.pdf') ? title : `${title}.pdf`;

    try {
      await workspaceApi.downloadDocument(projectId, doc.id, fileName);
    } catch (error) {
      toast.error(await readDownloadError(error));
    } finally {
      setDownloadingId(null);
    }
  };

  return { download, downloadingId };
}
