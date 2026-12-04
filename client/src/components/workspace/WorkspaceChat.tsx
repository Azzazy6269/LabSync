import { Fragment, useLayoutEffect, useRef } from 'react';
import { LoaderCircle, MessagesSquare, RefreshCw, TriangleAlert } from 'lucide-react';
import { toast } from 'sonner';
import { ListMessage } from '@/components/shared/ListMessage';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChatMessage } from '@/components/workspace/ChatMessage';
import { MessageComposer } from '@/components/workspace/MessageComposer';
import { useDocumentDownload } from '@/hooks/useDocumentDownload';
import { useSendMessage, useWorkspaceMessages } from '@/hooks/useWorkspace';
import type { SocketStatus } from '@/hooks/useWorkspaceSocket';
import { cn } from '@/lib/utils';
import type { SendMessageInput } from '@/schemas/workspace.schema';
import { getResearchErrorMessage } from '@/utils/projects.utils';
import { formatMessageDay, isSameDay } from '@/utils/workspace.utils';

interface WorkspaceChatProps {
  projectId: string;
  currentUserId: string;
  /** False once the research is published: the chat stays readable but read only. */
  canWrite: boolean;
  socketStatus: SocketStatus;
  /** Why the live connection is down, when known. */
  socketError: string | null;
  /** Names of the people writing right now. */
  typingNames: string[];
  onTyping: (isTyping: boolean) => void;
}

const GROUP_GAP_MS = 5 * 60 * 1000;

const SOCKET_LABELS: Record<SocketStatus, string> = {
  connecting: 'Connecting…',
  connected: 'Live',
  disconnected: 'Reconnecting…',
  error: 'Live updates unavailable',
};

export function WorkspaceChat({
  projectId,
  currentUserId,
  canWrite,
  socketStatus,
  socketError,
  typingNames,
  onTyping,
}: WorkspaceChatProps) {
  const messagesQuery = useWorkspaceMessages(projectId);
  const sendMessage = useSendMessage(projectId);
  const { download, downloadingId } = useDocumentDownload(projectId);

  const { messages, hasNextPage, isFetchingNextPage, fetchNextPage } = messagesQuery;

  const scrollRef = useRef<HTMLDivElement>(null);
  const lastMessageIdRef = useRef<string | undefined>(undefined);
  /** Scroll height before older messages were loaded, to keep the reader's position. */
  const heightBeforeLoadRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    if (heightBeforeLoadRef.current !== null) {
      el.scrollTop = el.scrollHeight - heightBeforeLoadRef.current;
      heightBeforeLoadRef.current = null;
      return;
    }

    const last = messages[messages.length - 1];
    if (last?.id === lastMessageIdRef.current) return;

    const isFirstLoad = lastMessageIdRef.current === undefined;
    lastMessageIdRef.current = last?.id;
    const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 280;
    if (isFirstLoad || nearBottom || last?.userId === currentUserId) {
      el.scrollTo({ top: el.scrollHeight });
    }
  }, [messages, currentUserId]);

  const loadOlder = async () => {
    heightBeforeLoadRef.current = scrollRef.current?.scrollHeight ?? null;
    const result = await fetchNextPage();
    if (result.isError) heightBeforeLoadRef.current = null;
  };

  const handleSend = async (payload: SendMessageInput): Promise<boolean> => {
    try {
      await sendMessage.mutateAsync(payload);
      return true;
    } catch (error) {
      toast.error(getResearchErrorMessage(error));
      return false;
    }
  };

  const renderMessages = () => {
    if (messagesQuery.isPending) {
      return (
        <div className="space-y-4" aria-hidden="true">
          {[0, 1, 2].map((item) => (
            <div key={item} className={cn('flex', item % 2 === 1 && 'justify-end')}>
              <div className="h-12 w-3/5 animate-pulse rounded-2xl bg-muted" />
            </div>
          ))}
        </div>
      );
    }

    if (messagesQuery.isError) {
      return (
        <ListMessage
          icon={TriangleAlert}
          tone="danger"
          title="We couldn’t load the conversation"
          description={getResearchErrorMessage(messagesQuery.error)}
          action={
            <Button
              variant="outline"
              size="sm"
              disabled={messagesQuery.isRefetching}
              onClick={() => void messagesQuery.refetch()}
            >
              {messagesQuery.isRefetching ? <LoaderCircle className="animate-spin" /> : <RefreshCw />}
              Try again
            </Button>
          }
        />
      );
    }

    if (messages.length === 0) {
      return (
        <ListMessage
          icon={MessagesSquare}
          title="No messages yet"
          description="Start the conversation, or attach a draft paper to get feedback."
        />
      );
    }

    return (
      <div className="flex flex-col gap-1">
        {hasNextPage && (
          <Button
            variant="ghost"
            size="sm"
            className="mx-auto mb-2"
            disabled={isFetchingNextPage}
            onClick={() => void loadOlder()}
          >
            {isFetchingNextPage && <LoaderCircle className="animate-spin" />}
            Load earlier messages
          </Button>
        )}

        {messages.map((message, index) => {
          const previous = messages[index - 1];
          const isNewDay = !previous || !isSameDay(previous.createdAt, message.createdAt);
          const showAuthor =
            isNewDay ||
            previous.userId !== message.userId ||
            new Date(message.createdAt).getTime() - new Date(previous.createdAt).getTime() > GROUP_GAP_MS;
          const isOwn = message.userId === currentUserId;

          return (
            <Fragment key={message.id}>
              {isNewDay && (
                <div className="my-3 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="h-px flex-1 bg-border" />
                  <span>{formatMessageDay(message.createdAt)}</span>
                  <span className="h-px flex-1 bg-border" />
                </div>
              )}
              <ChatMessage
                projectId={projectId}
                message={message}
                isOwn={isOwn}
                showAuthor={showAuthor}
                canModify={isOwn && canWrite}
                isDownloading={downloadingId === message.attachment?.id}
                onDownload={(doc) => void download(doc)}
              />
            </Fragment>
          );
        })}
      </div>
    );
  };

  return (
    <Card className="flex h-full min-h-0 flex-col gap-0 overflow-hidden py-0">
      <div className="flex items-center justify-between gap-3 border-b px-4 py-3">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold">Conversation</h2>
          <p className="truncate text-xs text-muted-foreground">
            Messages and draft papers shared in this workspace
          </p>
        </div>
        <span
          className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground"
          role="status"
        >
          <span
            className={cn(
              'size-2 rounded-full',
              socketStatus === 'connected' && 'bg-emerald-500',
              socketStatus === 'connecting' && 'animate-pulse bg-amber-500',
              (socketStatus === 'disconnected' || socketStatus === 'error') && 'bg-destructive'
            )}
          />
          {SOCKET_LABELS[socketStatus]}
          {socketStatus !== 'connected' && socketError && (
            <span className="max-w-40 truncate" title={socketError}>
              ({socketError})
            </span>
          )}
        </span>
      </div>

      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        {renderMessages()}
      </div>

      <p className="h-5 shrink-0 px-4 text-xs text-muted-foreground" aria-live="polite">
        {typingNames.length > 0 && `${typingNames.join(', ')} ${typingNames.length > 1 ? 'are' : 'is'} typing…`}
      </p>

      {canWrite ? (
        <MessageComposer isSending={sendMessage.isPending} onSend={handleSend} onTyping={onTyping} />
      ) : (
        <p className="border-t px-4 py-3 text-center text-sm text-muted-foreground">
          This research is published, so the conversation is read only.
        </p>
      )}
    </Card>
  );
}
