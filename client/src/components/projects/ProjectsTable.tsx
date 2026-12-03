import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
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
import { cn } from '@/lib/utils';
import type { ProjectListItem } from '@/types/projects.types';
import { formatDate } from '@/utils/auth.utils';
import { ProjectStatusBadge } from './ProjectStatusBadge';

/** Which person column to show: researchers care about the supervisor, others about the researcher. */
type PersonColumn = 'supervisor' | 'author';

const PERSON_LABELS: Record<PersonColumn, string> = {
  supervisor: 'Supervisor',
  author: 'Researcher',
};

interface ProjectsTableProps {
  projects: ProjectListItem[];
  person: PersonColumn;
  getDetailsPath: (projectId: string) => string;
  /** Dims the rows while a new page or filter is loading. */
  isRefreshing?: boolean;
}

interface ProjectEntryProps {
  project: ProjectListItem;
  person: PersonColumn;
  path: string;
}

/** A table from the md breakpoint up, a list of cards below it. */
export function ProjectsTable({
  projects,
  person,
  getDetailsPath,
  isRefreshing = false,
}: ProjectsTableProps) {
  return (
    <>
      <div className="hidden md:block">
        <Table>
          <ProjectsTableHead person={person} />
          <TableBody className={cn('transition-opacity', isRefreshing && 'opacity-60')}>
            {projects.map((project) => (
              <ProjectRow
                key={project.id}
                project={project}
                person={person}
                path={getDetailsPath(project.id)}
              />
            ))}
          </TableBody>
        </Table>
      </div>

      <div className={cn('transition-opacity md:hidden', isRefreshing && 'opacity-60')}>
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            person={person}
            path={getDetailsPath(project.id)}
          />
        ))}
      </div>
    </>
  );
}

export function ProjectsTableSkeleton({ rows = 8 }: { rows?: number }) {
  return (
    <div aria-busy="true" aria-label="Loading research" className="divide-y">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="flex items-center justify-between gap-4 px-4 py-3.5">
          <div className="space-y-2">
            <Skeleton className="h-4 w-56" />
            <Skeleton className="h-4 w-28" />
          </div>
          <Skeleton className="hidden h-4 w-32 md:block" />
          <Skeleton className="h-5 w-28 rounded-full" />
        </div>
      ))}
    </div>
  );
}

const HEAD_CLASS = 'h-11 px-4 text-xs font-medium text-muted-foreground';

function ProjectsTableHead({ person }: { person: PersonColumn }) {
  return (
    <TableHeader className="bg-muted/40">
      <TableRow className="hover:bg-transparent">
        <TableHead className={HEAD_CLASS}>Research</TableHead>
        <TableHead className={cn(HEAD_CLASS, 'hidden lg:table-cell')}>{PERSON_LABELS[person]}</TableHead>
        <TableHead className={HEAD_CLASS}>Status</TableHead>
        <TableHead className={cn(HEAD_CLASS, 'hidden xl:table-cell')}>Submitted</TableHead>
        <TableHead className={cn(HEAD_CLASS, 'w-14 text-right')}>
          <span className="sr-only">Actions</span>
        </TableHead>
      </TableRow>
    </TableHeader>
  );
}

function ProjectIdentity({ project, path }: { project: ProjectListItem; path: string }) {
  return (
    <Link
      to={path}
      className="group block min-w-0 max-w-full rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span dir="auto" className="block truncate text-sm font-medium group-hover:underline">
        {project.title}
      </span>
      <span dir="auto" className="block truncate text-sm text-muted-foreground">
        {project.field}
      </span>
    </Link>
  );
}

function PersonCell({ project, person }: { project: ProjectListItem; person: PersonColumn }) {
  const value = project[person];

  if (!value) return <span className="text-sm text-muted-foreground">Not assigned yet</span>;

  return (
    <div className="min-w-0">
      <p className="truncate text-sm">{value.fullName}</p>
      <p className="truncate text-xs text-muted-foreground">{value.email}</p>
    </div>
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

function ProjectRow({ project, person, path }: ProjectEntryProps) {
  return (
    <TableRow>
      <TableCell className="max-w-80 px-4 py-3.5">
        <ProjectIdentity project={project} path={path} />
      </TableCell>
      <TableCell className="hidden max-w-60 px-4 py-3.5 lg:table-cell">
        <PersonCell project={project} person={person} />
      </TableCell>
      <TableCell className="px-4 py-3.5">
        <ProjectStatusBadge status={project.status} />
      </TableCell>
      <TableCell className="hidden px-4 py-3.5 text-sm text-muted-foreground xl:table-cell">
        {formatDate(project.createdAt)}
      </TableCell>
      <TableCell className="px-4 py-3.5 text-right">
        <OpenButton project={project} path={path} />
      </TableCell>
    </TableRow>
  );
}

function ProjectCard({ project, person, path }: ProjectEntryProps) {
  return (
    <div className="flex items-start justify-between gap-3 border-b p-4 last:border-b-0">
      <div className="min-w-0 space-y-2.5">
        <ProjectIdentity project={project} path={path} />
        <ProjectStatusBadge status={project.status} />
        <p className="text-xs text-muted-foreground">
          {PERSON_LABELS[person]}: {project[person]?.fullName ?? 'Not assigned yet'}. Submitted{' '}
          {formatDate(project.createdAt)}
        </p>
      </div>
      <OpenButton project={project} path={path} />
    </div>
  );
}
