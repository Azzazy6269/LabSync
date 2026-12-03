import { BookOpenCheck, FileCheck, FlaskConical, Send, ShieldCheck, UserCheck } from 'lucide-react';
import type { TimelineItem } from '@/components/auth/common/ProgressTimeline';
import { getErrorMessage } from '@/hooks/useAuth';
import type { ProjectStatus } from '@/types/projects.types';

/** The API says "project"; users see "research". */
export const getResearchErrorMessage = (error: unknown): string =>
  getErrorMessage(error)
    .replace(/Project/g, 'Research')
    .replace(/project/g, 'research');

export const formatFileSize = (bytes: number): string =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

const STEPS = [
  { title: 'Proposal submitted', description: 'The research details and documents were sent.', icon: Send },
  { title: 'Admin review', description: 'The documents are checked and a supervisor is assigned.', icon: ShieldCheck },
  { title: 'Supervisor acknowledgement', description: 'The supervisor confirms the work has started.', icon: UserCheck },
  { title: 'Research in progress', description: 'Work together until the final paper is submitted.', icon: FlaskConical },
  { title: 'Final approval', description: 'The supervisor reviews the final paper.', icon: FileCheck },
  { title: 'Published', description: 'The paper is added to the lab knowledge base.', icon: BookOpenCheck },
];

/** Index of the step the research is currently on. */
const CURRENT_STEP: Record<Exclude<ProjectStatus, 'REJECTED'>, number> = {
  PENDING_ADMIN_APPROVAL: 1,
  PENDING_SUPERVISOR_ACKNOWLEDGEMENT: 2,
  IN_PROGRESS: 3,
  PENDING_FINAL_APPROVAL: 4,
  PUBLISHED: STEPS.length,
};

export const getResearchTimeline = (status: ProjectStatus): TimelineItem[] => {
  if (status === 'REJECTED') {
    return [
      { ...STEPS[0], status: 'done' },
      { ...STEPS[1], title: 'Rejected', description: 'The proposal was not accepted.', status: 'current' },
    ];
  }

  const current = CURRENT_STEP[status];
  return STEPS.map((step, index) => ({
    ...step,
    status: index < current ? 'done' : index === current ? 'current' : 'upcoming',
  }));
};
