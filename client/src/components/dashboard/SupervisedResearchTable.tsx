import type { MouseEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { ProjectStatusBadge } from '@/components/projects/ProjectStatusBadge';
import { buttonVariants } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { getSupervisorResearchPath } from '@/routes/paths';
import type { ProjectListItem } from '@/types/projects.types';

interface SupervisedResearchTableProps {
  projects: ProjectListItem[];
}

function useRowClick(path: string) {
  const navigate = useNavigate();

  return (event: MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest('a, button')) return;
    if (window.getSelection()?.toString()) return;
    navigate(path);
  };
}

export function SupervisedResearchTable({ projects }: SupervisedResearchTableProps) {
  return (
    <>
      <div className="hidden sm:block">
        <Table>
          <SupervisedResearchTableHead />
          <TableBody>
            {projects.map((project) => (
              <ResearchRow key={project.id} project={project} />
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="sm:hidden">
        {projects.map((project) => (
          <ResearchCard key={project.id} project={project} />
        ))}
      </div>
    </>
  );
}

export function SupervisedResearchTableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div aria-busy="true" aria-label="Loading supervised research" className="divide-y">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="flex items-center justify-between gap-4 px-4 py-3.5">
          <div className="space-y-2">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-3.5 w-28" />
          </div>
          <Skeleton className="h-5 w-24 rounded-full" />
        </div>
      ))}
    </div>
  );
}

const HEAD_CLASS = 'h-11 px-4 text-xs font-medium text-muted-foreground';

function SupervisedResearchTableHead() {
  return (
    <TableHeader className="bg-muted/40">
      <TableRow className="hover:bg-transparent">
        <TableHead className={HEAD_CLASS}>Research</TableHead>
        <TableHead className={HEAD_CLASS}>Status</TableHead>
        <TableHead className="h-11 w-12 px-4 text-right">
          <span className="sr-only">Actions</span>
        </TableHead>
      </TableRow>
    </TableHeader>
  );
}

function ResearchIdentity({ project, path }: { project: ProjectListItem; path: string }) {
  return (
    <Link
      to={path}
      className="group block min-w-0 max-w-full rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span dir="auto" className="block truncate text-sm font-medium group-hover:underline">
        {project.title}
      </span>
      <span className="block truncate text-xs text-muted-foreground">
        {project.author?.fullName ?? 'Unknown researcher'}
      </span>
    </Link>
  );
}

function OpenButton({ project, path }: { project: ProjectListItem; path: string }) {
  return (
    <Link
      to={path}
      className={buttonVariants({ variant: 'ghost', size: 'icon' })}
      aria-label={`View ${project.title}`}
    >
      <ChevronRight className="size-4" />
    </Link>
  );
}

function ResearchRow({ project }: { project: ProjectListItem }) {
  const path = getSupervisorResearchPath(project.id);
  const handleClick = useRowClick(path);

  return (
    <TableRow onClick={handleClick} className="cursor-pointer">
      <TableCell className="max-w-56 px-4 py-3.5">
        <ResearchIdentity project={project} path={path} />
      </TableCell>
      <TableCell className="px-4 py-3.5">
        <ProjectStatusBadge status={project.status} />
      </TableCell>
      <TableCell className="px-4 py-3.5 text-right">
        <OpenButton project={project} path={path} />
      </TableCell>
    </TableRow>
  );
}

function ResearchCard({ project }: { project: ProjectListItem }) {
  const path = getSupervisorResearchPath(project.id);
  const handleClick = useRowClick(path);

  return (
    <div
      onClick={handleClick}
      className="flex cursor-pointer items-center justify-between gap-3 border-b p-4 last:border-b-0"
    >
      <div className="min-w-0 space-y-2">
        <ResearchIdentity project={project} path={path} />
        <ProjectStatusBadge status={project.status} />
      </div>
      <OpenButton project={project} path={path} />
    </div>
  );
}