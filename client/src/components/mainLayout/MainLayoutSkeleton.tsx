import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

/** Same silhouette as MainLayout: sidebar, navbar and a content area. */
export function MainLayoutSkeleton() {
  return (
    <div className="flex min-h-svh bg-muted/30" aria-busy="true" aria-label="Loading workspace">
      <aside className="hidden h-svh w-64 shrink-0 flex-col border-r bg-background lg:flex">
        <div className="flex h-14 items-center gap-2.5 border-b px-5">
          <Skeleton className="size-9 rounded-lg" />
          <Skeleton className="h-5 w-24" />
        </div>
        <div className="flex-1 space-y-6 px-3 py-4">
          {[3, 2].map((count, group) => (
            <div key={group} className="space-y-2">
              <Skeleton className="ml-3 h-3 w-20" />
              {Array.from({ length: count }).map((_, index) => (
                <Skeleton key={index} className="h-9 w-full" />
              ))}
            </div>
          ))}
        </div>
        <div className="border-t p-3">
          <div className="flex items-center gap-3 rounded-lg border p-3">
            <Skeleton className="size-10 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-3 w-16" />
            </div>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center justify-between border-b bg-background px-4 sm:px-6">
          <Skeleton className="h-5 w-32" />
          <div className="flex items-center gap-2">
            <Skeleton className="size-8 rounded-md" />
            <Skeleton className="size-8 rounded-full" />
          </div>
        </header>
        <main className="flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
          <Skeleton className="h-8 w-56" />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <Card key={index} className="gap-0 py-0">
                <CardContent className="space-y-3 p-4">
                  <Skeleton className="h-3 w-20" />
                  <Skeleton className="h-6 w-16" />
                </CardContent>
              </Card>
            ))}
          </div>
          <Skeleton className="h-64 w-full" />
        </main>
      </div>
    </div>
  );
}
