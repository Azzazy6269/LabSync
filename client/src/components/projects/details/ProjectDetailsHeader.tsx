import { Link } from 'react-router-dom';
import { ArrowLeft, LoaderCircle, RefreshCw } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import type { ProjectDetails } from '@/types/projects.types';
import { formatDate } from '@/utils/auth.utils';
import { ProjectStatusBadge } from '../ProjectStatusBadge';

interface ProjectDetailsHeaderProps {
  project: ProjectDetails;
  backTo: string;
  backLabel: string;
  isRefreshing: boolean;
  onRefresh: () => void;
}

export function ProjectDetailsHeader({
  project,
  backTo,
  backLabel,
  isRefreshing,
  onRefresh,
}: ProjectDetailsHeaderProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <Link to={backTo} className={buttonVariants({ variant: 'ghost', size: 'sm', className: '-ml-2' })}>
          <ArrowLeft />
          {backLabel}
        </Link>
        <Button variant="outline" size="sm" disabled={isRefreshing} onClick={onRefresh}>
          {isRefreshing ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
          Refresh
        </Button>
      </div>

      <div className="space-y-2">
        <h1 dir="auto" className="break-words text-2xl font-semibold tracking-tight">
          {project.title}
        </h1>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
          <ProjectStatusBadge status={project.status} />
          <span dir="auto">{project.field}</span>
          <span>Submitted {formatDate(project.createdAt)}</span>
          <span>Updated {formatDate(project.updatedAt)}</span>
        </div>
      </div>
    </div>
  );
}
