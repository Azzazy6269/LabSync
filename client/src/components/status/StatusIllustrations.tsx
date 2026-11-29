import { cn } from '@/lib/utils';

interface IllustrationProps {
  className?: string;
}

/** Orbiting dashed ring shared by both illustrations. Motion is skipped for reduced-motion users. */
function OrbitRing() {
  return (
    <g className="origin-center [transform-box:fill-box] motion-safe:animate-[spin_28s_linear_infinite]">
      <circle
        cx="80"
        cy="80"
        r="70"
        className="stroke-sky-500/60 dark:stroke-sky-400/60"
        strokeWidth="1.5"
        strokeDasharray="6 8"
      />
      <circle cx="150" cy="80" r="4.5" className="fill-sky-500 dark:fill-sky-400" />
      <circle cx="10" cy="80" r="3.5" className="fill-rose-500 dark:fill-rose-400" />
    </g>
  );
}

export function SuspendedIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden="true"
      className={cn('size-40 overflow-visible', className)}
    >
      <circle cx="80" cy="80" r="62" className="fill-amber-500/10 motion-safe:animate-pulse" />
      <circle
        cx="80"
        cy="80"
        r="46"
        className="origin-center stroke-amber-400/50 [transform-box:fill-box] motion-safe:animate-ping"
        strokeWidth="2"
      />
      <OrbitRing />
      <path
        d="M80 34L117 48V80C117 104 101 120 80 128C59 120 43 104 43 80V48L80 34Z"
        className="fill-amber-500/15 stroke-amber-500 dark:stroke-amber-400"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect x="67" y="64" width="9" height="32" rx="4.5" className="fill-amber-500 dark:fill-amber-400" />
      <rect x="84" y="64" width="9" height="32" rx="4.5" className="fill-amber-500 dark:fill-amber-400" />
    </svg>
  );
}

export function UnauthorizedIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden="true"
      className={cn('size-40 overflow-visible', className)}
    >
      <circle cx="80" cy="80" r="62" className="fill-destructive/10 motion-safe:animate-pulse" />
      <circle
        cx="80"
        cy="80"
        r="46"
        className="origin-center stroke-destructive/40 [transform-box:fill-box] motion-safe:animate-ping"
        strokeWidth="2"
      />
      <OrbitRing />
      <path
        d="M62 76V62a18 18 0 0 1 36 0V76"
        className="stroke-destructive"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect
        x="48"
        y="74"
        width="64"
        height="48"
        rx="12"
        className="fill-destructive/15 stroke-destructive"
        strokeWidth="4"
      />
      <circle cx="80" cy="94" r="6" className="fill-destructive" />
      <path d="M80 98V108" className="stroke-destructive" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
