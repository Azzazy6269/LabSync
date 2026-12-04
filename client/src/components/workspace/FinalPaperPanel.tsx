import { CircleCheck } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DocumentRow } from '@/components/workspace/DocumentRow';
import { FinalPaperReview } from '@/components/workspace/FinalPaperReview';
import { SubmitFinalPaperForm } from '@/components/workspace/SubmitFinalPaperForm';
import { WorkspaceStatusBadge } from '@/components/workspace/WorkspaceStatusBadge';
import { useDocumentDownload } from '@/hooks/useDocumentDownload';
import type { UserRole } from '@/types/auth.types';
import type { ProjectStatus } from '@/types/projects.types';
import type { WorkspaceDocumentSummary } from '@/types/workspace.types';
import { formatDateTime } from '@/utils/workspace.utils';

interface FinalPaperPanelProps {
  projectId: string;
  status: ProjectStatus;
  role: UserRole;
  latestFinalPaper: WorkspaceDocumentSummary | null;
}

const DESCRIPTIONS: Record<'RESEARCHER' | 'SUPERVISOR', Partial<Record<ProjectStatus, string>>> = {
  RESEARCHER: {
    IN_PROGRESS: 'When your research is finished, upload the final paper for your supervisor’s approval.',
    PENDING_FINAL_APPROVAL: 'Your supervisor is reviewing the paper you submitted.',
    PUBLISHED: 'Your paper was approved and added to the lab knowledge base.',
  },
  SUPERVISOR: {
    IN_PROGRESS: 'The researcher has not submitted the final paper yet.',
    PENDING_FINAL_APPROVAL: 'Read the paper, then approve it or ask for changes.',
    PUBLISHED: 'You approved this paper and it is in the lab knowledge base.',
  },
};

/** The final paper flow, kept outside the chat: upload, review and approval. */
export function FinalPaperPanel({ projectId, status, role, latestFinalPaper }: FinalPaperPanelProps) {
  const { download, downloadingId } = useDocumentDownload(projectId);
  const isSupervisor = role === 'SUPERVISOR';
  const description = DESCRIPTIONS[isSupervisor ? 'SUPERVISOR' : 'RESEARCHER'][status];

  const canSubmit = !isSupervisor && status === 'IN_PROGRESS';
  const canReview = isSupervisor && status === 'PENDING_FINAL_APPROVAL' && latestFinalPaper !== null;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-sm">Final paper</CardTitle>
          <WorkspaceStatusBadge status={status} />
        </div>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>

      <CardContent className="space-y-4">
        {latestFinalPaper && (
          <div className="space-y-1.5">
            {status === 'IN_PROGRESS' && (
              <p className="text-xs text-muted-foreground">Previous submission</p>
            )}
            <DocumentRow
              title={latestFinalPaper.title}
              subtitle={`v${latestFinalPaper.version} · ${latestFinalPaper.uploadedBy.fullName} · ${formatDateTime(latestFinalPaper.createdAt)}`}
              isDownloading={downloadingId === latestFinalPaper.id}
              onDownload={() =>
                void download({
                  id: latestFinalPaper.id,
                  docType: 'FINAL_PAPER',
                  fileUrl: latestFinalPaper.fileUrl,
                  version: latestFinalPaper.version,
                  title: latestFinalPaper.title,
                })
              }
            />
          </div>
        )}

        {canSubmit && <SubmitFinalPaperForm projectId={projectId} />}
        {canReview && <FinalPaperReview projectId={projectId} />}

        {status === 'PUBLISHED' && (
          <p className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-300">
            <CircleCheck className="size-4" />
            Published
          </p>
        )}
      </CardContent>
    </Card>
  );
}
