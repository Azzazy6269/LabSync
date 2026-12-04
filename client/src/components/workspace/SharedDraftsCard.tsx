import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DocumentRow } from '@/components/workspace/DocumentRow';
import { useDocumentDownload } from '@/hooks/useDocumentDownload';
import { useSharedDrafts } from '@/hooks/useWorkspace';
import { getResearchErrorMessage } from '@/utils/projects.utils';
import { formatDateTime } from '@/utils/workspace.utils';

/** Every draft paper attached in the chat, newest first. */
export function SharedDraftsCard({ projectId }: { projectId: string }) {
  const draftsQuery = useSharedDrafts(projectId);
  const { download, downloadingId } = useDocumentDownload(projectId);
  const drafts = draftsQuery.data ?? [];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">Shared drafts</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {draftsQuery.isPending ? (
          <div className="h-14 animate-pulse rounded-lg bg-muted" aria-hidden="true" />
        ) : draftsQuery.isError ? (
          <p className="text-sm text-destructive">{getResearchErrorMessage(draftsQuery.error)}</p>
        ) : drafts.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Draft papers attached in the conversation are listed here.
          </p>
        ) : (
          <div className="max-h-72 space-y-2 overflow-y-auto">
            {drafts.map((draft) => (
              <DocumentRow
                key={draft.id}
                title={draft.title}
                subtitle={`v${draft.version} · ${draft.uploadedBy.fullName} · ${formatDateTime(draft.createdAt)}`}
                isDownloading={downloadingId === draft.id}
                onDownload={() => void download(draft)}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
