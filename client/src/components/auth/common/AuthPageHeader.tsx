import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

interface AuthPageHeaderProps {
  icon: LucideIcon;
  title: string;
  description?: ReactNode;
}

export function AuthPageHeader({ icon: Icon, title, description }: AuthPageHeaderProps) {
  return (
    <div className="mb-8 space-y-4">
      <div className="flex size-11 items-center justify-center rounded-xl border bg-card text-primary shadow-sm">
        <Icon className="size-5" />
      </div>
      <div className="space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
        {description && (
          <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
        )}
      </div>
    </div>
  );
}
