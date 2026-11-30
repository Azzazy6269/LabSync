import type { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export interface StatusInfoItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function StatusInfoList({ items }: { items: StatusInfoItem[] }) {
  return (
    <Card className="gap-0 py-0">
      <CardContent className="divide-y p-0">
        {items.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex gap-3 p-4">
            <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
              <Icon className="size-4" />
            </span>
            <div className="space-y-0.5">
              <p className="text-sm font-medium">{title}</p>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
