import { Skeleton } from '@/components/ui/skeleton';

export function ProjectDetailsSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading research" className="space-y-6">
      <div className="space-y-3">
        <Skeleton className="h-7 w-32" />
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-5 w-1/2" />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Skeleton className="h-40 rounded-xl" />
          <Skeleton className="h-48 rounded-xl" />
        </div>
        <div className="space-y-6">
          <Skeleton className="h-44 rounded-xl" />
          <Skeleton className="h-72 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
