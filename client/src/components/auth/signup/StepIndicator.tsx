import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StepIndicatorProps {
  steps: { title: string; description: string }[];
  current: number;
}

export function StepIndicator({ steps, current }: StepIndicatorProps) {
  return (
    <div className="space-y-2">
      <ol className="flex items-center gap-2" aria-label="Sign up progress">
        {steps.map((step, index) => {
          const state = index < current ? 'done' : index === current ? 'active' : 'todo';
          return (
            <li
              key={step.title}
              aria-current={state === 'active' ? 'step' : undefined}
              className="flex flex-1 items-center gap-2 last:flex-none"
            >
              <span
                className={cn(
                  'flex size-8 shrink-0 items-center justify-center rounded-full border text-sm font-medium transition-colors',
                  state === 'done' && 'border-primary bg-primary text-primary-foreground',
                  state === 'active' && 'border-primary text-primary',
                  state === 'todo' && 'text-muted-foreground'
                )}
              >
                {state === 'done' ? <Check className="size-4" /> : index + 1}
              </span>
              <span
                className={cn(
                  'hidden text-sm font-medium sm:block',
                  state === 'todo' && 'text-muted-foreground'
                )}
              >
                {step.title}
              </span>
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cn('h-px flex-1', index < current ? 'bg-primary' : 'bg-border')}
                />
              )}
            </li>
          );
        })}
      </ol>
      <p className="text-sm text-muted-foreground">
        Step {current + 1} of {steps.length}: {steps[current].description}
      </p>
    </div>
  );
}
