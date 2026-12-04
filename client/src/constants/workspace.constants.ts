import type { ProjectStatus } from '@/types/projects.types';

export const MESSAGES_PAGE_SIZE = 30;

/** Statuses where the workspace is open for work (chat and final paper). */
export const WORKSPACE_ACTIVE_STATUSES: ProjectStatus[] = ['IN_PROGRESS', 'PENDING_FINAL_APPROVAL'];

/**
 * Socket event names. Keep them in sync with server/src/services/socket.js
 * (emitNewMessage, emitUpdatedMessage, emitDeletedMessage and the room handlers).
 */
export const SOCKET_EVENTS = {
  join: 'workspace:join',
  leave: 'workspace:leave',
  typing: 'workspace:typing',
  error: 'workspace:error',
  newMessage: 'message:new',
  updatedMessage: 'message:updated',
  deletedMessage: 'message:deleted',
} as const;

/** A typing signal expires after this long without a refresh. */
export const TYPING_EXPIRE_MS = 4_000;

/** Fallback refresh for status changes (e.g. the final paper was submitted). */
export const WORKSPACE_POLL_MS = 20_000;
