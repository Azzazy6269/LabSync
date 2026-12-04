import { useCallback, useEffect, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { io, type Socket } from 'socket.io-client';
import { SOCKET_EVENTS, TYPING_EXPIRE_MS, WORKSPACE_POLL_MS } from '@/constants/workspace.constants';
import { projectKeys } from '@/hooks/useProjects';
import { workspaceKeys } from '@/hooks/useWorkspace';
import { useAuthStore } from '@/stores/useAuthStore';

/** `error` means the server refused to join the workspace room, so no live updates arrive. */
export type SocketStatus = 'connecting' | 'connected' | 'disconnected' | 'error';

interface TypingPayload {
  userId: string;
  fullName: string;
  isTyping: boolean;
}

/** VITE_SOCKET_URL wins; otherwise the origin of VITE_API_URL; otherwise this page's origin. */
const getSocketUrl = (): string => {
  const explicit = import.meta.env.VITE_SOCKET_URL as string | undefined;
  if (explicit) return explicit;

  const api = import.meta.env.VITE_API_URL as string | undefined;
  if (api) {
    try {
      return new URL(api, window.location.origin).origin;
    } catch {
      // Not a valid URL: use the page origin below.
    }
  }
  return window.location.origin;
};

/**
 * Keeps one workspace live. Message events refresh the workspace queries, so the cache stays
 * the single source of truth. A slow poll covers status changes (like a final paper submission)
 * and any gap while the socket is down. Also relays who is typing.
 */
export function useWorkspaceSocket(projectId: string | undefined) {
  const accessToken = useAuthStore((state) => state.accessToken);
  const queryClient = useQueryClient();
  const [status, setStatus] = useState<SocketStatus>('connecting');
  const [typing, setTyping] = useState<Record<string, string>>({});
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (!projectId || !accessToken) return;

    const socket = io(getSocketUrl(), { auth: { token: accessToken } });
    socketRef.current = socket;
    let hasConnected = false;
    const typingTimers = new Map<string, number>();

    const clearTyping = (userId?: string) => {
      if (!userId) return;
      window.clearTimeout(typingTimers.get(userId));
      typingTimers.delete(userId);
      setTyping((current) => {
        if (!(userId in current)) return current;
        const { [userId]: _removed, ...rest } = current;
        return rest;
      });
    };

    const clearAllTyping = () => {
      typingTimers.forEach((timer) => window.clearTimeout(timer));
      typingTimers.clear();
      setTyping({});
    };

    const refreshAll = () => {
      void queryClient.invalidateQueries({ queryKey: workspaceKeys.project(projectId) });
      void queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId) });
    };

    socket.on('connect', () => {
      setStatus('connected');
      socket.emit(SOCKET_EVENTS.join, projectId);
      // After a reconnect, catch up on anything missed while offline.
      if (hasConnected) refreshAll();
      hasConnected = true;
    });
    socket.on('disconnect', () => {
      setStatus('disconnected');
      clearAllTyping();
    });
    socket.on('connect_error', () => setStatus('disconnected'));
    // The server answers a refused join with this event.
    socket.on(SOCKET_EVENTS.error, () => setStatus('error'));

    socket.on(SOCKET_EVENTS.newMessage, (message?: { userId?: string }) => {
      clearTyping(message?.userId);
      refreshAll();
    });
    socket.on(SOCKET_EVENTS.updatedMessage, refreshAll);
    socket.on(SOCKET_EVENTS.deletedMessage, refreshAll);

    socket.on(SOCKET_EVENTS.typing, ({ userId, fullName, isTyping }: TypingPayload) => {
      if (!isTyping) {
        clearTyping(userId);
        return;
      }
      window.clearTimeout(typingTimers.get(userId));
      typingTimers.set(userId, window.setTimeout(() => clearTyping(userId), TYPING_EXPIRE_MS));
      setTyping((current) => (current[userId] === fullName ? current : { ...current, [userId]: fullName }));
    });

    const poll = window.setInterval(() => {
      void queryClient.invalidateQueries({ queryKey: workspaceKeys.overview(projectId) });
      if (!socket.connected) {
        void queryClient.invalidateQueries({
          queryKey: [...workspaceKeys.project(projectId), 'messages'],
        });
      }
    }, WORKSPACE_POLL_MS);

    return () => {
      window.clearInterval(poll);
      typingTimers.forEach((timer) => window.clearTimeout(timer));
      socket.emit(SOCKET_EVENTS.leave, projectId);
      socket.disconnect();
      socketRef.current = null;
    };
  }, [projectId, accessToken, queryClient]);

  const sendTyping = useCallback(
    (isTyping: boolean) => {
      if (!projectId) return;
      socketRef.current?.emit(SOCKET_EVENTS.typing, { projectId, isTyping });
    },
    [projectId]
  );

  return { status, typingNames: Object.values(typing), sendTyping };
}
