import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface DashboardSectionProps {
  title: string;
  description: string;
  viewAllTo: string;
  viewAllLabel: string;
  children: ReactNode;
}

/** A card with a title and a "view all" link, used to wrap the short lists on the dashboards. */
export function DashboardSection({
  title,
  description,
  viewAllTo,
  viewAllLabel,
  children,
}: DashboardSectionProps) {
  return (
    <Card className="gap-0 overflow-hidden py-0">
      <div className="flex items-center justify-between gap-3 border-b px-4 py-3.5">
        <div className="min-w-0">
          <h2 className="truncate text-base font-semibold">{title}</h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <Link
          to={viewAllTo}
          className={buttonVariants({ variant: 'outline', size: 'sm', className: 'shrink-0' })}
        >
          {viewAllLabel}
          <ArrowRight className="size-4" />
        </Link>
      </div>
      {children}
    </Card>
  );
}
