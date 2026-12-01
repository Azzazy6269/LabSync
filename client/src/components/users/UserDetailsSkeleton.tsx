import { Skeleton } from '@/components/ui/skeleton';

export function UserDetailsSkeleton() {
  return (
    <div className="space-y-6 p-6" aria-busy="true" aria-label="Loading user details">
      <div className="flex items-center gap-4">
        <Skeleton className="size-20 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-4 w-28" />
          <div className="flex gap-2">
            <Skeleton className="h-5 w-24 rounded-full" />
            <Skeleton className="h-5 w-24 rounded-full" />
          </div>
        </div>
      </div>
      {[3, 4].map((rows, group) => (
        <div key={group} className="space-y-4">
          <Skeleton className="h-4 w-20" />
          {Array.from({ length: rows }).map((_, index) => (
            <div key={index} className="flex items-center gap-3">
              <Skeleton className="size-8 rounded-md" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
