import { useState } from 'react';
import { Bot, Check, Copy, TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { RagChatMessage } from '@/types/rag.types';

interface RagChatBubbleProps {
  message: RagChatMessage;
  showAuthor: boolean;
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function RagChatBubble({ message, showAuthor }: RagChatBubbleProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={cn(
        'group flex flex-col gap-1',
        isUser ? 'items-end' : 'items-start',
        showAuthor ? 'mt-3 first:mt-0' : 'mt-0.5'
      )}
    >
      {showAuthor && (
        <div
          className={cn(
            'flex items-center gap-1.5 px-1 text-xs text-muted-foreground',
            isUser && 'flex-row-reverse'
          )}
        >
          {!isUser && (
            <span className="flex size-5 items-center justify-center rounded-full border bg-muted/60">
              <Bot className="size-3" />
            </span>
          )}
          <span className="font-medium text-foreground">{isUser ? 'You' : 'Lab Assistant'}</span>
          <span>{formatTime(message.timestamp)}</span>
        </div>
      )}

      <div className={cn('flex max-w-[85%] items-start gap-1.5 sm:max-w-[75%]', isUser && 'flex-row-reverse')}>
        <div
          dir="auto"
          className={cn(
            'whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
            isUser
              ? 'rounded-br-sm bg-primary text-primary-foreground'
              : message.isError
                ? 'rounded-bl-sm border border-destructive/30 bg-destructive/10 text-destructive'
                : 'rounded-bl-sm bg-muted text-foreground'
          )}
        >
          {message.isError && (
            <div className="mb-1 flex items-center gap-1.5 text-xs font-medium">
              <TriangleAlert className="size-3.5 shrink-0" />
              <span>Search error</span>
            </div>
          )}
          {message.content}
        </div>

        {!isUser && !message.isError && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => void handleCopy()}
            aria-label="Copy response"
            className="size-7 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
          >
            {copied ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5" />}
          </Button>
        )}
      </div>
    </div>
  );
}