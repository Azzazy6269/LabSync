import { AuthAlert, type AuthAlertTone } from '@/components/auth/common/AuthAlert';
import type { ProjectDetails, ProjectStatus } from '@/types/projects.types';

/** PENDING_ADMIN_APPROVAL is missing: a supervisor is only assigned after that step. */
const NOTICES: Partial<
  Record<ProjectStatus, { tone: AuthAlertTone; title: string; message: string }>
> = {
  PENDING_SUPERVISOR_ACKNOWLEDGEMENT: {
    tone: 'warning',
    title: 'Waiting for your acknowledgement',
    message: 'Check the research details and documents, then acknowledge the assignment.',
  },
  IN_PROGRESS: {
    tone: 'info',
    title: 'Research in progress',
    message: 'You are supervising this research.',
  },
  PENDING_FINAL_APPROVAL: {
    tone: 'warning',
    title: 'Final paper waiting for your review',
    message: 'The researcher submitted the final paper for your approval.',
  },
  PUBLISHED: {
    tone: 'success',
    title: 'Research published',
    message: 'The final paper was approved and added to the lab knowledge base.',
  },
  REJECTED: {
    tone: 'error',
    title: 'Research rejected',
    message: 'This research will not continue.',
  },
};

/** Tells the supervisor where the research stands. */
export function SupervisorStatusNotice({ project }: { project: ProjectDetails }) {
  const notice = NOTICES[project.status];
  if (!notice) return null;

  return (
    <AuthAlert tone={notice.tone} title={notice.title}>
      {notice.message}
    </AuthAlert>
  );
}
