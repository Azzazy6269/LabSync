import { Download, FileText, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DocumentRowProps {
  title: string;
  subtitle: string;
  isDownloading: boolean;
  onDownload: () => void;
}

/** One downloadable PDF in a list. */
export function DocumentRow({ title, subtitle, isDownloading, onDownload }: DocumentRowProps) {
  return (
    <div className="flex items-center gap-3 rounded-lg border bg-muted/30 p-3">
      <FileText className="size-5 shrink-0 text-muted-foreground" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{title}</p>
        <p className="truncate text-xs text-muted-foreground">{subtitle}</p>
      </div>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="size-8"
        disabled={isDownloading}
        onClick={onDownload}
        aria-label={`Download ${title}`}
      >
        {isDownloading ? <LoaderCircle className="size-4 animate-spin" /> : <Download className="size-4" />}
      </Button>
    </div>
  );
}
