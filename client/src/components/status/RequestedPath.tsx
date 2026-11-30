/** Shows the address the user tried to open. */
export function RequestedPath({ path }: { path: string }) {
  return (
    <div className="rounded-lg border bg-card px-4 py-3 text-center text-sm">
      <span className="text-muted-foreground">You tried to open </span>
      <code className="break-all rounded bg-muted px-1.5 py-0.5 font-mono text-xs">{path}</code>
    </div>
  );
}
