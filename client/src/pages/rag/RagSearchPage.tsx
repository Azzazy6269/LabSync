import { RagChat } from '@/components/rag/RagChat';

export function RagSearchPage() {
  return (
    <div className="mx-auto flex h-[calc(100vh-7rem)] min-h-[520px] w-full max-w-7xl flex-col gap-4">
      <header className="shrink-0 space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Knowledge Base</h1>
        <p className="text-sm text-muted-foreground">
          Query the lab&apos;s research archive and get synthesized answers from indexed papers.
        </p>
      </header>

      <div className="min-h-0 flex-1">
        <RagChat />
      </div>
    </div>
  );
}