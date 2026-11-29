import { useId } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { APP_NAME } from '@/constants/auth.constants';

interface BrandLogoProps {
  className?: string;
  /** Use when placed inside AuthBrandPanel (adapts to light teal paper & dark ink). */
  onPanel?: boolean;
  /** Force light-on-dark styling regardless of theme. */
  inverted?: boolean;
}

export function BrandLogo({
  className,
  onPanel = false,
  inverted = false,
}: BrandLogoProps) {
  const uid = useId();

  // Icon IDs
  const flaskClipId = `${uid}-flask-clip`;
  const violetGradId = `${uid}-violet-grad`;
  const tealGradId = `${uid}-teal-grad`;
  const coralGradId = `${uid}-coral-grad`;
  const amberGradId = `${uid}-amber-grad`;
  const orbitCyanId = `${uid}-orbit-cyan`;
  const orbitRoseId = `${uid}-orbit-rose`;

  // Wordmark IDs
  const syncWordGradId = `${uid}-sync-word-grad`;
  const accentDotGradId = `${uid}-accent-dot-grad`;

  return (
    <Link
      to="/"
      aria-label={APP_NAME}
      className={cn(
        'group inline-flex items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring',
        '[--atom-emerald:#10b981] [--atom-violet:#8b5cf6] [--bond-stroke:#64748b] [--coral-end:#ea580c] [--coral-start:#fb7185] [--flask-stroke:#0284c7] [--gold-end:#d97706] [--gold-start:#fbbf24] [--orbit-a:#0ea5e9] [--orbit-b:#f43f5e] [--sync-end:#0284c7] [--sync-start:#0d9488] [--teal-end:#0f766e] [--teal-start:#14b8a6] [--violet-end:#5b21b6] [--violet-start:#9333ea]',
        inverted
          ? '[--atom-emerald:#34d399] [--atom-violet:#c084fc] [--bond-stroke:#94a3b8] [--coral-end:#fb923c] [--coral-start:#fda4af] [--flask-stroke:#38bdf8] [--gold-end:#f59e0b] [--gold-start:#fde047] [--orbit-a:#38bdf8] [--orbit-b:#fb7185] [--sync-end:#38bdf8] [--sync-start:#2dd4bf] [--teal-end:#0d9488] [--teal-start:#2dd4bf] [--violet-end:#7e22ce] [--violet-start:#c084fc] [--word-primary:#ffffff]'
          : onPanel
            ? '[--word-primary:#0b1f24] dark:[--atom-emerald:#34d399] dark:[--atom-violet:#c084fc] dark:[--bond-stroke:#94a3b8] dark:[--coral-end:#fb923c] dark:[--coral-start:#fda4af] dark:[--flask-stroke:#38bdf8] dark:[--gold-end:#f59e0b] dark:[--gold-start:#fde047] dark:[--orbit-a:#38bdf8] dark:[--orbit-b:#fb7185] dark:[--sync-end:#38bdf8] dark:[--sync-start:#2dd4bf] dark:[--teal-end:#0d9488] dark:[--teal-start:#2dd4bf] dark:[--violet-end:#7e22ce] dark:[--violet-start:#c084fc] dark:[--word-primary:#ffffff]'
            : '[--word-primary:#0f172a] dark:[--atom-emerald:#34d399] dark:[--atom-violet:#c084fc] dark:[--bond-stroke:#94a3b8] dark:[--coral-end:#fb923c] dark:[--coral-start:#fda4af] dark:[--flask-stroke:#38bdf8] dark:[--gold-end:#f59e0b] dark:[--gold-start:#fde047] dark:[--orbit-a:#38bdf8] dark:[--orbit-b:#fb7185] dark:[--sync-end:#38bdf8] dark:[--sync-start:#2dd4bf] dark:[--teal-end:#0d9488] dark:[--teal-start:#2dd4bf] dark:[--violet-end:#7e22ce] dark:[--violet-start:#c084fc] dark:[--word-primary:#f8fafc]',
        className
      )}
    >
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="size-10 shrink-0 transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={flaskClipId}>
            <path d="M18.2 16L10.6 32.1C9.8 33.6 10.7 34.4 12 34.4H28C29.3 34.4 30.2 33.6 29.4 32.1L21.8 16H18.2Z" />
          </clipPath>

          <linearGradient id={violetGradId} x1="10" y1="21" x2="29" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" style={{ stopColor: 'var(--violet-start)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--violet-end)' }} />
          </linearGradient>

          <linearGradient id={tealGradId} x1="10" y1="24" x2="30" y2="35" gradientUnits="userSpaceOnUse">
            <stop offset="0%" style={{ stopColor: 'var(--teal-start)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--teal-end)' }} />
          </linearGradient>

          <linearGradient id={coralGradId} x1="12" y1="26" x2="36" y2="12" gradientUnits="userSpaceOnUse">
            <stop offset="0%" style={{ stopColor: 'var(--coral-start)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--coral-end)' }} />
          </linearGradient>

          <linearGradient id={amberGradId} x1="18" y1="10" x2="39" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" style={{ stopColor: 'var(--gold-start)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--gold-end)' }} />
          </linearGradient>

          <linearGradient id={orbitCyanId} x1="3" y1="18" x2="37" y2="31" gradientUnits="userSpaceOnUse">
            <stop offset="0%" style={{ stopColor: 'var(--orbit-a)' }} stopOpacity="0.9" />
            <stop offset="50%" style={{ stopColor: 'var(--teal-start)' }} stopOpacity="0.2" />
            <stop offset="100%" style={{ stopColor: 'var(--orbit-a)' }} stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id={orbitRoseId} x1="3" y1="31" x2="37" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" style={{ stopColor: 'var(--orbit-b)' }} stopOpacity="0.85" />
            <stop offset="50%" style={{ stopColor: 'var(--gold-start)' }} stopOpacity="0.2" />
            <stop offset="100%" style={{ stopColor: 'var(--orbit-b)' }} stopOpacity="0.9" />
          </linearGradient>
        </defs>

        <ellipse
          cx="20"
          cy="24.5"
          rx="17.2"
          ry="5.8"
          transform="rotate(-24 20 24.5)"
          stroke={`url(#${orbitCyanId})`}
          strokeWidth="1.35"
          strokeDasharray="28 5 14 5"
        />
        <ellipse
          cx="20"
          cy="24.5"
          rx="17.2"
          ry="5.8"
          transform="rotate(24 20 24.5)"
          stroke={`url(#${orbitRoseId})`}
          strokeWidth="1.35"
          strokeDasharray="24 6 16 4"
        />

        <circle cx="4.6" cy="31.3" r="1.7" style={{ fill: 'var(--orbit-a)' }} />
        <circle cx="35.4" cy="31.3" r="1.7" style={{ fill: 'var(--orbit-b)' }} />

        <path
          d="M21.8 6.8L27.5 4.6L33.6 7.6L32.4 13.8L26.5 12.6L27.5 4.6M33.6 7.6L38.8 5.4"
          style={{ stroke: 'var(--bond-stroke)' }}
          strokeOpacity="0.55"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <g clipPath={`url(#${flaskClipId})`}>
          <path
            d="M9 21.8C14 19.6 19.5 23.8 25 21.6C27.8 20.5 29.8 21.3 31 22.2V35H9V21.8Z"
            fill={`url(#${violetGradId})`}
          />
          <path
            d="M9 25.2C14.5 27.4 20 23.2 26 25.4C28.4 26.3 30 25.8 31 25V35H9V25.2Z"
            fill={`url(#${tealGradId})`}
            fillOpacity="0.92"
          />
          <path
            d="M9 29.4C14.2 27.8 19.8 31.4 25.5 29.2C28 28.2 29.8 28.8 31 29.5V35H9V29.4Z"
            fill={`url(#${coralGradId})`}
            fillOpacity="0.88"
          />
          <circle cx="15.5" cy="27.8" r="1.2" fill="#FFFFFF" fillOpacity="0.65" />
          <circle cx="22.8" cy="31.2" r="1.4" fill="#FFFFFF" fillOpacity="0.55" />
          <circle cx="19.2" cy="24.2" r="0.9" fill={`url(#${amberGradId})`} />
        </g>

        <path
          d="M16 7.2H24M17.5 7.2V15.5L9.5 32.5C8.4 34.6 9.8 36 12 36H28C30.2 36 31.6 34.6 30.5 32.5L22.5 15.5V7.2"
          style={{ stroke: 'var(--flask-stroke)' }}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d="M17.1 17.8L12.3 28.2"
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="1.4"
          strokeLinecap="round"
        />

        <path
          d="M22.5 20.5H24.3M23.8 24H25.9M25.3 27.5H27.5"
          style={{ stroke: 'var(--flask-stroke)' }}
          strokeOpacity="0.75"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        <circle cx="19.4" cy="13.2" r="1.3" fill={`url(#${amberGradId})`} />
        <circle cx="20.9" cy="10.2" r="1" fill={`url(#${coralGradId})`} />

        <circle cx="27.5" cy="4.6" r="2" style={{ fill: 'var(--atom-emerald)' }} />
        <circle cx="33.6" cy="7.6" r="2.5" fill={`url(#${coralGradId})`} />
        <circle cx="38.8" cy="5.4" r="1.5" fill={`url(#${amberGradId})`} />
        <circle cx="32.4" cy="13.8" r="1.9" style={{ fill: 'var(--atom-violet)' }} />
        <circle cx="26.5" cy="12.6" r="1.4" style={{ fill: 'var(--flask-stroke)' }} />
      </svg>

      <svg
        viewBox="0 0 136 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-7 w-auto shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={syncWordGradId} x1="58" y1="8" x2="128" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" style={{ stopColor: 'var(--sync-start)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--sync-end)' }} />
          </linearGradient>

          <linearGradient id={accentDotGradId} x1="128" y1="23" x2="134" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" style={{ stopColor: 'var(--coral-start)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--gold-end)' }} />
          </linearGradient>
        </defs>

        <g
          style={{ stroke: 'var(--word-primary)' }}
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* L */}
          <path d="M4 7.5V23.4C4 25.6 5.4 27 7.6 27H15.8" />
          {/* a */}
          <path d="M32.4 17.5A6.3 6.7 0 1 0 32.4 22.8M32.6 13.6V27" />
          {/* b */}
          <path d="M38.6 7.5V27M38.8 17.5A6.3 6.7 0 1 1 38.8 22.8" />
        </g>

        <g
          stroke={`url(#${syncWordGradId})`}
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* S */}
          <path d="M72.2 10.6C70.8 7.9 67.9 7.2 65.5 7.2C61.8 7.2 59.4 9.2 59.4 11.9C59.4 14.8 62.2 16.1 66.2 17.1C70.4 18.1 73 19.6 73 22.5C73 25.3 70.2 27 66 27C62.6 27 60.1 25.8 58.8 23.4" />
          {/* y */}
          <path d="M78.2 13.6L84.2 26.2M90.5 13.6L82.4 29.8C81.4 31.8 79.9 32.8 77.8 32.6" />
          {/* n */}
          <path d="M96 13.6V27M96 19C96 15.5 98.8 13.6 102.3 13.6C105.8 13.6 108.5 15.6 108.5 19.2V27" />
          {/* c */}
          <path d="M126 16.6C124.8 14.6 122.8 13.6 120.4 13.6C116.7 13.6 114 16.4 114 20.3C114 24.2 116.7 27 120.4 27C122.8 27 124.8 25.9 126 23.9" />
          <path d="M87.5 31.4H125.5" strokeWidth="1.75" strokeOpacity="0.65" />
        </g>

        <circle cx="131" cy="25.6" r="2.1" fill={`url(#${accentDotGradId})`} />
      </svg>
    </Link>
  );
}