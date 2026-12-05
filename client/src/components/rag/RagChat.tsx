import { useLayoutEffect, useRef } from 'react';
import { Bot, RotateCcw, Sparkles } from 'lucide-react';
import { RagChatBubble } from '@/components/rag/RagChatBubble';
import { RagMessageComposer } from '@/components/rag/RagMessageComposer';
import { ListMessage } from '@/components/shared/ListMessage';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useRagSearch } from '@/hooks/useRagSearch';
import { cn } from '@/lib/utils';

const GROUP_GAP_MS = 5 * 60 * 1000;

export function RagChat() {
  const { messages, isLoading, sendQuery, clearChat } = useRagSearch();
  const scrollRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages, isLoading]);

  const renderMessages = () => {
    if (messages.length === 0) {
      return (
        <ListMessage
          icon={Sparkles}
          title="Ask the lab knowledge base"
          description="Search across approved research papers, proposals, and lab documentation using natural language."
        />
      );
    }

    return (
      <div className="flex flex-col">
        {messages.map((message, index) => {
          const previous = messages[index - 1];
          const showAuthor =
            !previous ||
            previous.role !== message.role ||
            new Date(message.timestamp).getTime() - new Date(previous.timestamp).getTime() >
              GROUP_GAP_MS;

          return <RagChatBubble key={message.id} message={message} showAuthor={showAuthor} />;
        })}

        {isLoading && (
          <div className="mt-3 flex flex-col items-start gap-1">
            <div className="flex items-center gap-1.5 px-1 text-xs text-muted-foreground">
              <span className="flex size-5 items-center justify-center rounded-full border bg-muted/60">
                <Bot className="size-3" />
              </span>
              <span className="font-medium text-foreground">Lab Assistant</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-muted px-4 py-3">
              <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
              <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
              <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground" />
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <Card className="flex h-full min-h-0 flex-col gap-0 overflow-hidden py-0">
      <div className="flex items-center justify-between gap-3 border-b px-4 py-3">
        <div className="min-w-0">
          <h2 className="text-sm font-semibold">Knowledge Base Chat</h2>
          <p className="truncate text-xs text-muted-foreground">
            Answers grounded in the lab&apos;s indexed research repository
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground" role="status">
            <span
              className={cn(
                'size-2 rounded-full',
                isLoading ? 'animate-pulse bg-amber-500' : 'bg-emerald-500'
              )}
            />
            {isLoading ? 'Searching…' : 'Ready'}
          </span>

          {messages.length > 0 && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={isLoading}
              onClick={clearChat}
            >
              <RotateCcw className="size-3.5" />
              Clear
            </Button>
          )}
        </div>
      </div>

      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        {renderMessages()}
      </div>

      <p className="h-5 shrink-0 px-4 text-xs text-muted-foreground" aria-live="polite">
        {isLoading && 'Retrieving relevant context from the knowledge base…'}
      </p>

      <RagMessageComposer isLoading={isLoading} onSend={sendQuery} />
    </Card>
  );
}