import type { ReactNode } from 'react';
import { ProgressTimeline } from '@/components/auth/common/ProgressTimeline';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { ProjectDetails } from '@/types/projects.types';
import { getResearchTimeline } from '@/utils/projects.utils';
import { ProjectDocumentsCard } from './ProjectDocumentsCard';
import { ProjectPeopleCard } from './ProjectPeopleCard';

interface ProjectDetailsViewProps {
  project: ProjectDetails;
  /** Role-specific message shown above the content. */
  notice?: ReactNode;
  /** Role-specific actions shown at the top of the side column. */
  actions?: ReactNode;
}

/** Body of the details page. Role-neutral, so every role can reuse it. */
export function ProjectDetailsView({ project, notice, actions }: ProjectDetailsViewProps) {
  return (
    <div className="space-y-6">
      {notice}

      <div className="grid items-start gap-6 lg:grid-cols-3">
        <div className="min-w-0 space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p dir="auto" className="whitespace-pre-wrap break-words text-sm leading-relaxed">
                {project.description}
              </p>
            </CardContent>
          </Card>

          <ProjectDocumentsCard projectId={project.id} documents={project.documents} />
        </div>

        <div className="min-w-0 space-y-6">
          {actions}
          <ProjectPeopleCard project={project} />
          <Card>
            <CardHeader>
              <CardTitle>Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <ProgressTimeline items={getResearchTimeline(project.status)} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
