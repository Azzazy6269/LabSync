import { Link } from 'react-router-dom';
import { MessagesSquare } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import type { UserRole } from '@/types/auth.types';
import type { ProjectStatus } from '@/types/projects.types';
import { getWorkspacePath, isWorkspaceActive } from '@/utils/workspace.utils';

interface OpenWorkspaceButtonProps {
  projectId: string;
  status: ProjectStatus;
  role: UserRole;
  size?: 'sm' | 'default';
}

/** Shows only while the research is in progress or waiting for the final approval. */
export function OpenWorkspaceButton({ projectId, status, role, size = 'default' }: OpenWorkspaceButtonProps) {
  if (!isWorkspaceActive(status)) return null;

  return (
    <Link to={getWorkspacePath(role, projectId)} className={buttonVariants({ size })}>
      <MessagesSquare />
      Open workspace
    </Link>
  );
}
