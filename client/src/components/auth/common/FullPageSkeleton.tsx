import { MainLayoutSkeleton } from '@/components/mainLayout/MainLayoutSkeleton';

/** Shown while the session is restored from the stored token. Matches the MainLayout silhouette. */
export function FullPageSkeleton() {
  return <MainLayoutSkeleton />;
}
