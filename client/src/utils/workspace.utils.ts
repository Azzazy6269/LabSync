import { WORKSPACE_ACTIVE_STATUSES } from '@/constants/workspace.constants';
import {
  getResearcherWorkspacePath,
  getSupervisorWorkspacePath,
  ROUTES,
} from '@/routes/paths';
import type { UserRole } from '@/types/auth.types';
import type { ProjectStatus } from '@/types/projects.types';

export const isWorkspaceActive = (status: ProjectStatus): boolean =>
  WORKSPACE_ACTIVE_STATUSES.includes(status);

export const getWorkspacePath = (role: UserRole, projectId: string): string =>
  role === 'SUPERVISOR' ? getSupervisorWorkspacePath(projectId) : getResearcherWorkspacePath(projectId);

export const getWorkspaceListPath = (role: UserRole): string =>
  role === 'SUPERVISOR' ? ROUTES.SUPERVISOR_WORKSPACES : ROUTES.RESEARCHER_WORKSPACES;

const timeFormat = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' });
const dayFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
const dateTimeFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

export const formatMessageTime = (iso: string): string => timeFormat.format(new Date(iso));
export const formatDateTime = (iso: string): string => dateTimeFormat.format(new Date(iso));

export const isSameDay = (a: string, b: string): boolean =>
  new Date(a).toDateString() === new Date(b).toDateString();

export const formatMessageDay = (iso: string): string => {
  const now = new Date();
  const yesterday = new Date();
  yesterday.setDate(now.getDate() - 1);
  if (isSameDay(iso, now.toISOString())) return 'Today';
  if (isSameDay(iso, yesterday.toISOString())) return 'Yesterday';
  return dayFormat.format(new Date(iso));
};
