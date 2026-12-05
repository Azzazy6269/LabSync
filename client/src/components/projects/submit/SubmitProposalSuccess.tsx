import { Link } from 'react-router-dom';
import { CircleCheck } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { getResearcherResearchPath } from '@/routes/paths';
import type { SubmitProposalData } from '@/types/projects.types';
import { ProjectStatusBadge } from '../ProjectStatusBadge';

interface SubmitProposalSuccessProps {
  project: SubmitProposalData;
  onSubmitAnother: () => void;
}

export function SubmitProposalSuccess({ project, onSubmitAnother }: SubmitProposalSuccessProps) {
  return (
    <div className="space-y-6 animate-in fade-in-0 duration-500">
      <div className="flex items-start gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <CircleCheck className="size-6" />
        </span>
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">Proposal submitted</h2>
          <p className="text-sm text-muted-foreground">
            An administrator will review your documents before assigning a supervisor.
          </p>
        </div>
      </div>

      <dl className="divide-y rounded-lg border text-sm">
        <div className="flex items-center justify-between gap-4 px-4 py-3">
          <dt className="text-muted-foreground">Title</dt>
          <dd dir="auto" className="min-w-0 truncate font-medium">
            {project.title}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4 px-4 py-3">
          <dt className="text-muted-foreground">Status</dt>
          <dd>
            <ProjectStatusBadge status={project.status} />
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4 px-4 py-3">
          <dt className="text-muted-foreground">Documents</dt>
          <dd className="font-medium">{project.documents.length} uploaded</dd>
        </div>
      </dl>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          to={getResearcherResearchPath(project.id)}
          className={buttonVariants({ className: 'flex-1' })}
        >
          View research
        </Link>
        <Button variant="outline" className="flex-1" onClick={onSubmitAnother}>
          Submit another
        </Button>
      </div>
    </div>
  );
}
