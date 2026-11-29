import { Skeleton } from '@/components/ui/skeleton';
import { ProfileSkeleton } from '@/components/auth/profile/ProfileSkeleton';

/** Shown while the session is being restored from the stored token. */
export function FullPageSkeleton() {
  return (
    <div className="min-h-svh bg-muted/30">
      <div className="border-b bg-background">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <Skeleton className="size-9 rounded-lg" />
            <Skeleton className="h-5 w-24" />
          </div>
          <Skeleton className="size-8 rounded-md" />
        </div>
      </div>
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <ProfileSkeleton />
      </main>
    </div>
  );
}
