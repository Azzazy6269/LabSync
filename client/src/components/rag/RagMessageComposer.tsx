import { useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { LoaderCircle, SendHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { queryGlobalRagSchema } from '@/schemas/rag.schema';

interface RagMessageComposerProps {
  isLoading: boolean;
  onSend: (query: string) => Promise<void>;
}

export function RagMessageComposer({ isLoading, onSend }: RagMessageComposerProps) {
  const [value, setValue] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const resetHeight = () => {
    const el = textareaRef.current;
    if (el) el.style.height = 'auto';
  };

  const handleInput = (nextValue: string) => {
    setValue(nextValue);
    if (validationError) setValidationError(null);

    const el = textareaRef.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
    }
  };

  const submit = async () => {
    if (isLoading) return;

    const parsed = queryGlobalRagSchema.safeParse({ query: value });
    if (!parsed.success) {
      setValidationError(parsed.error.issues[0]?.message ?? 'Invalid query');
      return;
    }

    const query = parsed.data.query;
    setValue('');
    setValidationError(null);
    resetHeight();
    await onSend(query);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void submit();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void submit();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border-t bg-background px-4 py-3">
      {validationError && (
        <p className="mb-1.5 text-xs text-destructive" role="alert">
          {validationError}
        </p>
      )}

      <div className="flex items-end gap-2">
        <textarea
          ref={textareaRef}
          rows={1}
          dir="auto"
          value={value}
          disabled={isLoading}
          onChange={(e) => handleInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask a question about the lab's research…"
          aria-label="Knowledge base query"
          className="max-h-40 min-h-10 flex-1 resize-none rounded-xl border border-input bg-muted/30 px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50"
        />

        <Button
          type="submit"
          size="icon"
          disabled={isLoading || value.trim().length < 3}
          aria-label="Send query"
          className="size-10 shrink-0 rounded-xl"
        >
          {isLoading ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <SendHorizontal className="size-4" />
          )}
        </Button>
      </div>

      <div className="mt-1.5 flex items-center justify-between text-[11px] text-muted-foreground">
        <span>Press Enter to send, Shift + Enter for a new line</span>
        <span>{value.trim().length} / 5000</span>
      </div>
    </form>
  );
}