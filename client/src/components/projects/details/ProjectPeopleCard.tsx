import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { ProjectDetails } from '@/types/projects.types';
import { getInitials } from '@/utils/auth.utils';

export function ProjectPeopleCard({ project }: { project: ProjectDetails }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>People</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Person role="Researcher" person={project.author} />
        <Person role="Supervisor" person={project.supervisor} />
      </CardContent>
    </Card>
  );
}

function Person({ role, person }: { role: string; person: ProjectDetails['supervisor'] }) {
  return (
    <div className="space-y-2">
      <p className="text-xs text-muted-foreground">{role}</p>
      {person ? (
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback>{getInitials(person.fullName)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{person.fullName}</p>
            <p dir="auto" className="truncate text-xs text-muted-foreground">
              {person.jobTitle}
            </p>
            <a
              href={`mailto:${person.email}`}
              className="block truncate text-xs text-muted-foreground hover:underline"
            >
              {person.email}
            </a>
          </div>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">Not assigned yet</p>
      )}
    </div>
  );
}
