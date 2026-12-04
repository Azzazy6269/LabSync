import { useState } from 'react';
import { Check, Download, FileText, LoaderCircle, Pencil, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import { ConfirmDialog } from '@/components/shared/ConfirmDialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ROLE_LABELS } from '@/constants/users.constants';
import { useDeleteMessage, useEditMessage } from '@/hooks/useWorkspace';
import { cn } from '@/lib/utils';
import { editMessageSchema } from '@/schemas/workspace.schema';
import type { ProjectDocument } from '@/types/projects.types';
import type { WorkspaceMessage } from '@/types/workspace.types';
import { getResearchErrorMessage } from '@/utils/projects.utils';
import { formatMessageTime } from '@/utils/workspace.utils';

interface ChatMessageProps {
  projectId: string;
  message: WorkspaceMessage;
  isOwn: boolean;
  /** First message of a group: shows the author and time. */
  showAuthor: boolean;
  /** Own messages can be edited or deleted while the chat is open. */
  canModify: boolean;
  isDownloading: boolean;
  onDownload: (doc: ProjectDocument) => void;
}

export function ChatMessage({
  projectId,
  message,
  isOwn,
  showAuthor,
  canModify,
  isDownloading,
  onDownload,
}: ChatMessageProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(message.content ?? '');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const editMutation = useEditMessage(projectId);
  const deleteMutation = useDeleteMessage(projectId);

  const { attachment } = message;
  const isEdited =
    Boolean(message.updatedAt) &&
    new Date(message.updatedAt!).getTime() - new Date(message.createdAt).getTime() > 1000;
  // The API cannot edit an empty message, so attachment-only messages are not editable.
  const canEdit = canModify && Boolean(message.content);

  const startEdit = () => {
    setDraft(message.content ?? '');
    setEditing(true);
  };

  const saveEdit = async () => {
    const parsed = editMessageSchema.safeParse({ content: draft });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? 'Write a message first.');
      return;
    }
    if (parsed.data.content === message.content) {
      setEditing(false);
      return;
    }
    try {
      await editMutation.mutateAsync({ messageId: message.id, payload: parsed.data });
      setEditing(false);
    } catch (error) {
      toast.error(getResearchErrorMessage(error));
    }
  };

  const confirmRemove = async () => {
    try {
      await deleteMutation.mutateAsync(message.id);
      setConfirmDelete(false);
    } catch (error) {
      toast.error(getResearchErrorMessage(error));
    }
  };

  return (
    <div className={cn('flex flex-col gap-1', isOwn ? 'items-end' : 'items-start', showAuthor && 'pt-3')}>
      {showAuthor && (
        <div className="flex items-baseline gap-2 px-1 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">{isOwn ? 'You' : message.user.fullName}</span>
          <span>{ROLE_LABELS[message.user.role]}</span>
          <time dateTime={message.createdAt}>{formatMessageTime(message.createdAt)}</time>
        </div>
      )}

      {editing ? (
        <div className="w-full max-w-[88%] space-y-2">
          <Textarea
            value={draft}
            autoFocus
            className="min-h-16 resize-none"
            aria-label="Edit message"
            disabled={editMutation.isPending}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setEditing(false);
              if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) void saveEdit();
            }}
          />
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={editMutation.isPending}
              onClick={() => setEditing(false)}
            >
              <X />
              Cancel
            </Button>
            <Button type="button" size="sm" disabled={editMutation.isPending} onClick={() => void saveEdit()}>
              {editMutation.isPending ? <LoaderCircle className="animate-spin" /> : <Check />}
              Save
            </Button>
          </div>
        </div>
      ) : (
        <div className={cn('group flex max-w-[88%] items-center gap-1', isOwn && 'flex-row-reverse')}>
          <div
            className={cn(
              'min-w-0 rounded-2xl px-3.5 py-2 text-sm',
              isOwn ? 'rounded-br-md bg-primary text-primary-foreground' : 'rounded-bl-md bg-muted'
            )}
          >
            {message.content && <p className="whitespace-pre-wrap break-words">{message.content}</p>}

            {attachment && (
              <button
                type="button"
                disabled={isDownloading}
                onClick={() =>
                  onDownload({
                    id: attachment.id,
                    docType: attachment.docType,
                    fileUrl: attachment.fileUrl,
                    version: attachment.version,
                    title: attachment.title,
                  })
                }
                className={cn(
                  'flex w-full min-w-48 items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs transition-colors disabled:opacity-60',
                  message.content && 'mt-2',
                  isOwn
                    ? 'border-primary-foreground/25 hover:bg-primary-foreground/10'
                    : 'border-border bg-background hover:bg-accent'
                )}
              >
                <FileText className="size-4 shrink-0" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{attachment.title}</span>
                  <span className="opacity-70">Draft v{attachment.version}</span>
                </span>
                {isDownloading ? (
                  <LoaderCircle className="size-4 animate-spin" />
                ) : (
                  <Download className="size-4" />
                )}
              </button>
            )}

            {isEdited && <span className="mt-1 block text-[11px] opacity-70">Edited</span>}
          </div>

          {canModify && (
            <div className="flex sm:opacity-0 sm:transition-opacity sm:focus-within:opacity-100 sm:group-hover:opacity-100">
              {canEdit && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-7 text-muted-foreground"
                  onClick={startEdit}
                  aria-label="Edit message"
                >
                  <Pencil className="size-3.5" />
                </Button>
              )}
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-7 text-muted-foreground"
                onClick={() => setConfirmDelete(true)}
                aria-label="Delete message"
              >
                <Trash2 className="size-3.5" />
              </Button>
            </div>
          )}
        </div>
      )}

      <ConfirmDialog
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        title="Delete this message?"
        description={
          attachment
            ? 'The message and its attached draft will be removed for everyone. This can’t be undone.'
            : 'The message will be removed for everyone. This can’t be undone.'
        }
        confirmLabel="Delete"
        destructive
        isPending={deleteMutation.isPending}
        onConfirm={() => void confirmRemove()}
      />
    </div>
  );
}
