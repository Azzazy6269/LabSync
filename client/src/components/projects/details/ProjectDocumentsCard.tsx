import { Download, FileText, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getDocumentTypeLabel } from '@/constants/projects.constants';
import { useDocumentDownload } from '@/hooks/useDocumentDownload';
import type { ProjectDocument } from '@/types/projects.types';
import { formatDate } from '@/utils/auth.utils';

interface ProjectDocumentsCardProps {
  projectId: string;
  documents: ProjectDocument[];
}

export function ProjectDocumentsCard({ projectId, documents }: ProjectDocumentsCardProps) {
  const { download, downloadingId } = useDocumentDownload(projectId);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Documents</CardTitle>
      </CardHeader>
      <CardContent>
        {documents.length === 0 ? (
          <p className="text-sm text-muted-foreground">No documents are attached to this research.</p>
        ) : (
          <ul className="divide-y rounded-lg border">
            {documents.map((doc) => (
              <li key={doc.id} className="flex items-center gap-3 p-3">
                <FileText className="size-5 shrink-0 text-muted-foreground" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">
                    {getDocumentTypeLabel(doc.docType)}
                    {doc.docType === 'FINAL_PAPER' && doc.version ? ` (version ${doc.version})` : ''}
                  </p>
                  <p dir="auto" className="truncate text-xs text-muted-foreground">
                    {doc.title}
                  </p>
                  {doc.createdAt && (
                    <p className="text-xs text-muted-foreground">Uploaded {formatDate(doc.createdAt)}</p>
                  )}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={downloadingId !== null}
                  onClick={() => void download(doc)}
                  aria-label={`Download ${getDocumentTypeLabel(doc.docType)}`}
                >
                  {downloadingId === doc.id ? <LoaderCircle className="animate-spin" /> : <Download />}
                  <span className="hidden sm:inline">Download</span>
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
