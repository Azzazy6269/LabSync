import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { FileText, LoaderCircle, Paperclip, Send, X } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { MAX_PDF_SIZE_BYTES, MAX_PDF_SIZE_MB } from '@/constants/projects.constants';
import { TYPING_EXPIRE_MS } from '@/constants/workspace.constants';
import type { SendMessageInput } from '@/schemas/workspace.schema';
import { formatFileSize } from '@/utils/projects.utils';

interface MessageComposerProps {
  isSending: boolean;
  /** Resolves to true when the message was sent, so the composer can clear itself. */
  onSend: (payload: SendMessageInput) => Promise<boolean>;
  /** Tells the other person that you are writing (or stopped). */
  onTyping: (isTyping: boolean) => void;
}

/** Resend the typing signal at this pace so it does not expire while you keep writing. */
const TYPING_REFRESH_MS = TYPING_EXPIRE_MS / 2;
/** Stop signalling after this long without a keystroke. */
const TYPING_IDLE_MS = 2500;

export function MessageComposer({ isSending, onSend, onTyping }: MessageComposerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [text, setText] = useState('');
  const [file, setFile] = useState<File | undefined>();

  const isTypingRef = useRef(false);
  const lastSignalRef = useRef(0);
  const idleTimerRef = useRef<number | undefined>(undefined);

  const stopTyping = () => {
    window.clearTimeout(idleTimerRef.current);
    if (!isTypingRef.current) return;
    isTypingRef.current = false;
    onTyping(false);
  };

  const handleTextChange = (value: string) => {
    setText(value);
    if (!value.trim()) {
      stopTyping();
      return;
    }
    const now = Date.now();
    if (!isTypingRef.current || now - lastSignalRef.current > TYPING_REFRESH_MS) {
      isTypingRef.current = true;
      lastSignalRef.current = now;
      onTyping(true);
    }
    window.clearTimeout(idleTimerRef.current);
    idleTimerRef.current = window.setTimeout(stopTyping, TYPING_IDLE_MS);
  };

  // Leaving the page must not leave "is typing" on the other screen.
  useEffect(
    () => () => {
      window.clearTimeout(idleTimerRef.current);
      if (isTypingRef.current) onTyping(false);
    },
    [onTyping]
  );

  const canSend = (text.trim().length > 0 || Boolean(file)) && !isSending;

  const pickFile = (next: File | undefined) => {
    if (inputRef.current) inputRef.current.value = '';
    if (!next) return;
    if (next.type !== 'application/pdf' && !next.name.toLowerCase().endsWith('.pdf')) {
      toast.error('Only PDF files can be attached.');
      return;
    }
    if (next.size > MAX_PDF_SIZE_BYTES) {
      toast.error(`The file is larger than ${MAX_PDF_SIZE_MB} MB.`);
      return;
    }
    setFile(next);
  };

  const submit = async () => {
    if (!canSend) return;
    stopTyping();
    const sent = await onSend({ content: text.trim() || undefined, attachment: file });
    if (sent) {
      setText('');
      setFile(undefined);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void submit();
    }
  };

  return (
    <div className="space-y-2 border-t p-3">
      {file && (
        <div className="flex items-center gap-2 rounded-lg border bg-muted/30 px-3 py-2">
          <FileText className="size-4 shrink-0 text-muted-foreground" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{file.name}</p>
            <p className="text-xs text-muted-foreground">Draft paper · {formatFileSize(file.size)}</p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-7"
            disabled={isSending}
            onClick={() => setFile(undefined)}
            aria-label="Remove attachment"
          >
            <X className="size-4" />
          </Button>
        </div>
      )}

      <div className="flex items-end gap-2">
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="sr-only"
          tabIndex={-1}
          onChange={(event) => pickFile(event.target.files?.[0])}
        />
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="size-10 shrink-0"
          disabled={isSending}
          onClick={() => inputRef.current?.click()}
          aria-label="Attach a PDF"
        >
          <Paperclip />
        </Button>
        <Textarea
          value={text}
          rows={1}
          placeholder="Write a message…"
          aria-label="Message"
          className="max-h-32 min-h-10 resize-none"
          disabled={isSending}
          onChange={(event) => handleTextChange(event.target.value)}
          onKeyDown={handleKeyDown}
        />
        <Button
          type="button"
          size="icon"
          className="size-10 shrink-0"
          disabled={!canSend}
          onClick={() => void submit()}
          aria-label="Send message"
        >
          {isSending ? <LoaderCircle className="animate-spin" /> : <Send />}
        </Button>
      </div>
    </div>
  );
}
