import { Fragment } from 'react';
import { cn } from '@/lib/utils';

const ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const COLUMNS = Array.from({ length: 12 }, (_, index) => index + 1);
const PULSING_WELL = { row: 2, column: 6 };

// Wells fade across columns like a dilution series.
const getWellOpacity = (row: number, column: number) =>
  Math.max(0.14, 1 - column / 13 - (row % 3) * 0.07);

const isControlWell = (row: number, column: number) =>
  row === ROWS.length - 1 && column >= 10;

/**
 * Decorative 96-well plate. One amber well marks the sample waiting for review.
 * Colors follow the theme through the --well CSS variable (deep teal in light mode, bright teal in dark mode).
 */
export function PlateIllustration({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'rounded-2xl border p-4 [--well:174_72%_30%] dark:[--well:172_62%_52%]',
        'border-[#0b1f24]/10 bg-white/60 dark:border-white/10 dark:bg-white/[0.04]',
        className
      )}
    >
      <div className="grid grid-cols-[1rem_repeat(12,minmax(0,1fr))] items-center gap-1.5">
        <span />
        {COLUMNS.map((column) => (
          <span
            key={column}
            className="text-center text-[10px] tabular-nums text-[#0b1f24]/45 dark:text-white/40"
          >
            {column}
          </span>
        ))}

        {ROWS.map((label, row) => (
          <Fragment key={label}>
            <span className="text-[10px] text-[#0b1f24]/45 dark:text-white/40">{label}</span>
            {COLUMNS.map((_, column) => {
              const isPulse = row === PULSING_WELL.row && column === PULSING_WELL.column;
              const isControl = isControlWell(row, column);

              return (
                <span
                  key={`${label}${column + 1}`}
                  className={cn(
                    'aspect-square rounded-full',
                    isControl && 'border border-[#0b1f24]/25 dark:border-white/20',
                    isPulse &&
                      'bg-amber-500 ring-2 ring-amber-400/50 motion-safe:animate-pulse dark:bg-amber-300 dark:ring-amber-200/60'
                  )}
                  style={
                    isControl || isPulse
                      ? undefined
                      : { backgroundColor: `hsl(var(--well) / ${getWellOpacity(row, column)})` }
                  }
                />
              );
            })}
          </Fragment>
        ))}
      </div>
      <p className="mt-4 text-xs text-[#0b1f24]/55 dark:text-white/50">
        Plate A, 96 samples. The amber well is waiting for review.
      </p>
    </div>
  );
}
