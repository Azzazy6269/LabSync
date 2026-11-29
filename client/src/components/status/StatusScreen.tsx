import type { ReactNode } from 'react';

interface StatusScreenProps {
  illustration: ReactNode;
  title: string;
  description: ReactNode;
  /** Extra content between the description and the actions. */
  children?: ReactNode;
  actions?: ReactNode;
}

export function StatusScreen({
  illustration,
  title,
  description,
  children,
  actions,
}: StatusScreenProps) {
  return (
    <div className="space-y-8 animate-in fade-in-0 slide-in-from-bottom-2 duration-500">
      <div className="flex flex-col items-center gap-6 text-center">
        {illustration}
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
      </div>

      {children}

      {actions && <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">{actions}</div>}
    </div>
  );
}
