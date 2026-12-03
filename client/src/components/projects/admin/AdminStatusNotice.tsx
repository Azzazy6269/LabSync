import { AuthAlert, type AuthAlertTone } from '@/components/auth/common/AuthAlert';
import type { ProjectDetails, ProjectStatus } from '@/types/projects.types';

const NOTICES: Record<ProjectStatus, { tone: AuthAlertTone; title: string; message: string }> = {
  PENDING_ADMIN_APPROVAL: {
    tone: 'warning',
    title: 'Waiting for your review',
    message: 'Check the documents, then approve or reject the proposal.',
  },
  PENDING_SUPERVISOR_ACKNOWLEDGEMENT: {
    tone: 'info',
    title: 'Supervisor assigned',
    message: 'Waiting for the supervisor to acknowledge the research.',
  },
  IN_PROGRESS: {
    tone: 'info',
    title: 'Research in progress',
    message: 'The researcher and the supervisor are working on it.',
  },
  PENDING_FINAL_APPROVAL: {
    tone: 'warning',
    title: 'Final paper under review',
    message: 'The supervisor is reviewing the final paper.',
  },
  PUBLISHED: {
    tone: 'success',
    title: 'Research published',
    message: 'The final paper was approved and added to the lab knowledge base.',
  },
  REJECTED: {
    tone: 'error',
    title: 'Proposal rejected',
    message: 'This proposal was not accepted.',
  },
};

/** Tells the admin where the research stands. */
export function AdminStatusNotice({ project }: { project: ProjectDetails }) {
  const { tone, title, message } = NOTICES[project.status];
  const reason = project.status === 'REJECTED' ? project.rejectionReason : null;

  return (
    <AuthAlert tone={tone} title={title}>
      {message}
      {reason && (
        <span dir="auto" className="mt-2 block whitespace-pre-wrap font-medium">
          Reason: {reason}
        </span>
      )}
    </AuthAlert>
  );
}
