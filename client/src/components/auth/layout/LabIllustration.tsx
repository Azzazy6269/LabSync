import { useId, type CSSProperties } from 'react';
import { cn } from '@/lib/utils';

/**
 * Animated lab scene for the auth brand panel: a sloshing flask, orbiting rings,
 * floating molecules, two status cards and twinkling sparkles.
 * Colors follow the logo palette and switch with the `.dark` class on <html>.
 * Animations are disabled automatically for users who prefer reduced motion.
 */

const STYLES = `
.lx-root{
  --lx-violet-a:#9333ea;--lx-violet-b:#5b21b6;
  --lx-teal-a:#14b8a6;--lx-teal-b:#0f766e;
  --lx-coral-a:#fb7185;--lx-coral-b:#ea580c;
  --lx-gold-a:#fbbf24;--lx-gold-b:#d97706;
  --lx-cyan:#0ea5e9;--lx-rose:#f43f5e;--lx-emerald:#10b981;--lx-violet:#8b5cf6;
  --lx-line:#0284c7;--lx-bond:#64748b;
  --lx-card:rgba(255,255,255,.88);--lx-card-stroke:rgba(11,31,36,.12);--lx-ink:#0b1f24;
}
.dark .lx-root{
  --lx-violet-a:#c084fc;--lx-violet-b:#7e22ce;
  --lx-teal-a:#2dd4bf;--lx-teal-b:#0d9488;
  --lx-coral-a:#fda4af;--lx-coral-b:#fb923c;
  --lx-gold-a:#fde047;--lx-gold-b:#f59e0b;
  --lx-cyan:#38bdf8;--lx-rose:#fb7185;--lx-emerald:#34d399;--lx-violet:#c084fc;
  --lx-line:#38bdf8;--lx-bond:#94a3b8;
  --lx-card:rgba(255,255,255,.07);--lx-card-stroke:rgba(255,255,255,.16);--lx-ink:#ffffff;
}
.lx-anim{transform-box:fill-box;transform-origin:center}
.lx-spin{transform-origin:260px 210px}
.lx-draw{stroke-dasharray:100}

@keyframes lx-spin{to{transform:rotate(360deg)}}
@keyframes lx-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes lx-slosh{0%,100%{transform:translate(-3px,.25px)}50%{transform:translate(3px,-.25px)}}
@keyframes lx-rise{0%{transform:translateY(0);opacity:0}15%{opacity:.85}100%{transform:translateY(-8px);opacity:0}}
@keyframes lx-rise-out{0%{transform:translateY(0) scale(.6);opacity:0}20%{opacity:.9}100%{transform:translateY(-14px) scale(1.1);opacity:0}}
@keyframes lx-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.2)}}
@keyframes lx-glow{0%,100%{transform:scale(1);opacity:.9}50%{transform:scale(1.08);opacity:1}}
@keyframes lx-twinkle{0%,100%{opacity:.25;transform:scale(.7)}50%{opacity:1;transform:scale(1.15)}}
@keyframes lx-draw{0%{stroke-dashoffset:100}55%,100%{stroke-dashoffset:0}}
@keyframes lx-ping{0%{transform:scale(1);opacity:.55}100%{transform:scale(1.9);opacity:0}}

@media (prefers-reduced-motion:no-preference){
  .lx-spin{animation:lx-spin var(--d,40s) linear infinite}
  .lx-reverse{animation-direction:reverse}
  .lx-float{animation:lx-float var(--d,7s) ease-in-out infinite;animation-delay:var(--delay,0s)}
  .lx-slosh{animation:lx-slosh var(--d,5s) ease-in-out infinite;animation-delay:var(--delay,0s)}
  .lx-rise{animation:lx-rise var(--d,3s) ease-in infinite;animation-delay:var(--delay,0s)}
  .lx-rise-out{animation:lx-rise-out var(--d,4s) ease-out infinite;animation-delay:var(--delay,0s)}
  .lx-pulse{animation:lx-pulse var(--d,3.6s) ease-in-out infinite;animation-delay:var(--delay,0s)}
  .lx-glow{animation:lx-glow var(--d,7s) ease-in-out infinite}
  .lx-twinkle{animation:lx-twinkle var(--d,3s) ease-in-out infinite;animation-delay:var(--delay,0s)}
  .lx-draw{animation:lx-draw var(--d,5s) ease-in-out infinite;animation-delay:var(--delay,0s)}
  .lx-ping{animation:lx-ping var(--d,2.4s) ease-out infinite;animation-delay:var(--delay,0s)}
}
`;

const fill = (name: string): CSSProperties => ({ fill: `var(--${name})` });
const stroke = (name: string): CSSProperties => ({ stroke: `var(--${name})` });
const anim = (duration: string, delay = '0s'): CSSProperties =>
  ({ '--d': duration, '--delay': delay }) as CSSProperties;

interface AtomProps {
  cx: number;
  cy: number;
  r: number;
  color: string;
  delay?: string;
}

function Atom({ cx, cy, r, color, delay = '0s' }: AtomProps) {
  return (
    <g>
      <circle
        className="lx-anim lx-pulse"
        style={{ ...fill(color), ...anim('3.6s', delay) }}
        cx={cx}
        cy={cy}
        r={r}
      />
      <circle cx={cx - r * 0.3} cy={cy - r * 0.3} r={r * 0.28} fill="#fff" fillOpacity="0.5" />
    </g>
  );
}

function Bond({ d }: { d: string }) {
  return (
    <path
      d={d}
      style={stroke('lx-bond')}
      strokeOpacity="0.55"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

interface SparkleProps {
  x: number;
  y: number;
  s: number;
  color: string;
  delay: string;
}

function Sparkle({ x, y, s, color, delay }: SparkleProps) {
  return (
    <path
      className="lx-anim lx-twinkle"
      style={{ ...stroke(color), ...anim('3.2s', delay) }}
      d={`M${x - s} ${y}H${x + s}M${x} ${y - s}V${y + s}`}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  );
}

export function LabIllustration({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const ids = {
    flask: `${uid}-flask`,
    violet: `${uid}-violet`,
    teal: `${uid}-teal`,
    coral: `${uid}-coral`,
    glowA: `${uid}-glow-a`,
    glowB: `${uid}-glow-b`,
    glowC: `${uid}-glow-c`,
  };

  return (
    <div aria-hidden="true" className={cn('lx-root w-full', className)}>
      <style>{STYLES}</style>

      <svg
        viewBox="0 0 520 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
      >
        <defs>
          <clipPath id={ids.flask}>
            <path d="M18.2 16L10.6 32.1C9.8 33.6 10.7 34.4 12 34.4H28C29.3 34.4 30.2 33.6 29.4 32.1L21.8 16H18.2Z" />
          </clipPath>

          <linearGradient id={ids.violet} x1="10" y1="20" x2="30" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" style={{ stopColor: 'var(--lx-violet-a)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--lx-violet-b)' }} />
          </linearGradient>
          <linearGradient id={ids.teal} x1="10" y1="24" x2="30" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" style={{ stopColor: 'var(--lx-teal-a)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--lx-teal-b)' }} />
          </linearGradient>
          <linearGradient id={ids.coral} x1="10" y1="28" x2="30" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" style={{ stopColor: 'var(--lx-coral-a)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--lx-coral-b)' }} />
          </linearGradient>

          <radialGradient id={ids.glowA}>
            <stop offset="0%" style={{ stopColor: 'var(--lx-violet)', stopOpacity: 0.3 }} />
            <stop offset="100%" style={{ stopColor: 'var(--lx-violet)', stopOpacity: 0 }} />
          </radialGradient>
          <radialGradient id={ids.glowB}>
            <stop offset="0%" style={{ stopColor: 'var(--lx-teal-a)', stopOpacity: 0.28 }} />
            <stop offset="100%" style={{ stopColor: 'var(--lx-teal-a)', stopOpacity: 0 }} />
          </radialGradient>
          <radialGradient id={ids.glowC}>
            <stop offset="0%" style={{ stopColor: 'var(--lx-coral-a)', stopOpacity: 0.28 }} />
            <stop offset="100%" style={{ stopColor: 'var(--lx-coral-a)', stopOpacity: 0 }} />
          </radialGradient>
        </defs>

        {/* Soft color glows */}
        <circle className="lx-anim lx-glow" style={anim('7s')} cx="260" cy="210" r="190" fill={`url(#${ids.glowA})`} />
        <circle className="lx-anim lx-glow" style={anim('9s')} cx="90" cy="320" r="120" fill={`url(#${ids.glowB})`} />
        <circle className="lx-anim lx-glow" style={anim('8s')} cx="440" cy="90" r="120" fill={`url(#${ids.glowC})`} />

        {/* Orbit rings */}
        <g className="lx-spin" style={anim('46s')}>
          <circle
            cx="260"
            cy="210"
            r="168"
            style={stroke('lx-cyan')}
            strokeOpacity="0.55"
            strokeWidth="1.4"
            strokeDasharray="34 8 18 8"
          />
          <circle cx="428" cy="210" r="5" style={fill('lx-cyan')} />
          <circle cx="92" cy="210" r="3.5" style={fill('lx-gold-a')} />
        </g>
        <g className="lx-spin lx-reverse" style={anim('60s')}>
          <circle
            cx="260"
            cy="210"
            r="136"
            style={stroke('lx-rose')}
            strokeOpacity="0.5"
            strokeWidth="1.4"
            strokeDasharray="26 9 14 9"
          />
          <circle cx="260" cy="74" r="4.5" style={fill('lx-rose')} />
          <circle cx="260" cy="346" r="3.5" style={fill('lx-emerald')} />
        </g>

        {/* Bench */}
        <ellipse cx="260" cy="300" rx="104" ry="8" style={fill('lx-ink')} fillOpacity="0.1" />
        <path
          d="M110 298H410"
          style={stroke('lx-bond')}
          strokeOpacity="0.4"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Test tube, left */}
        <g>
          <path d="M168 268V288a8 8 0 0 0 16 0V268Z" style={fill('lx-teal-a')} fillOpacity="0.85" />
          <circle
            className="lx-rise"
            style={{ ...anim('3s', '-1s'), fill: '#fff' }}
            cx="176"
            cy="282"
            r="1.8"
            fillOpacity="0.7"
          />
          <path
            d="M166 242V288a10 10 0 0 0 20 0V242M163 242H189"
            style={stroke('lx-line')}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Test tube, right */}
        <g>
          <path d="M336 274V288a8 8 0 0 0 16 0V274Z" style={fill('lx-violet')} fillOpacity="0.85" />
          <circle
            className="lx-rise"
            style={{ ...anim('3.4s', '-2s'), fill: '#fff' }}
            cx="344"
            cy="283"
            r="1.6"
            fillOpacity="0.7"
          />
          <path
            d="M334 252V288a10 10 0 0 0 20 0V252M331 252H357"
            style={stroke('lx-line')}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Main flask (logo geometry, scaled up) */}
        <g transform="translate(140 79) scale(6)">
          <g clipPath={`url(#${ids.flask})`}>
            <path
              className="lx-slosh"
              style={anim('4.2s')}
              d="M3 22C9 19.5 14 24.5 20 22S31 19.5 37 22V38H3Z"
              fill={`url(#${ids.violet})`}
            />
            <path
              className="lx-slosh"
              style={anim('5s', '-1.5s')}
              d="M3 26C9 28.5 14 23.5 20 26S31 28.5 37 26V38H3Z"
              fill={`url(#${ids.teal})`}
              fillOpacity="0.92"
            />
            <path
              className="lx-slosh"
              style={anim('5.8s', '-3s')}
              d="M3 30C9 27.5 14 32.5 20 30S31 27.5 37 30V38H3Z"
              fill={`url(#${ids.coral})`}
              fillOpacity="0.9"
            />

            <circle className="lx-rise" style={{ ...anim('3.4s', '-0.2s'), fill: '#fff' }} cx="15.5" cy="31" r="0.8" fillOpacity="0.7" />
            <circle className="lx-rise" style={{ ...anim('3s', '-1.4s'), fill: '#fff' }} cx="22.5" cy="32" r="1" fillOpacity="0.6" />
            <circle className="lx-rise" style={{ ...anim('3.8s', '-2.2s'), fill: '#fff' }} cx="19.2" cy="29" r="0.7" fillOpacity="0.7" />
            <circle className="lx-rise" style={{ ...anim('3.2s', '-0.8s'), fill: '#fff' }} cx="25.4" cy="30" r="0.8" fillOpacity="0.6" />
            <circle className="lx-rise" style={{ ...anim('4s', '-3s'), fill: '#fff' }} cx="12.8" cy="32.5" r="0.6" fillOpacity="0.6" />
          </g>

          <path
            d="M16 7.2H24M17.5 7.2V15.5L9.5 32.5C8.4 34.6 9.8 36 12 36H28C30.2 36 31.6 34.6 30.5 32.5L22.5 15.5V7.2"
            style={stroke('lx-line')}
            strokeWidth="0.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.1 17.8L12.3 28.2"
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="0.7"
            strokeLinecap="round"
          />
          <path
            d="M22.5 20.5H24.3M23.8 24H25.9M25.3 27.5H27.5"
            style={stroke('lx-line')}
            strokeOpacity="0.75"
            strokeWidth="0.6"
            strokeLinecap="round"
          />

          {/* Bubbles escaping from the neck */}
          <circle
            className="lx-anim lx-rise-out"
            style={{ ...anim('4s'), ...stroke('lx-line') }}
            cx="19.6"
            cy="6.2"
            r="1"
            strokeWidth="0.35"
          />
          <circle
            className="lx-anim lx-rise-out"
            style={{ ...anim('4.6s', '-1.6s'), ...stroke('lx-coral-a') }}
            cx="21.4"
            cy="5.2"
            r="0.7"
            strokeWidth="0.35"
          />
          <circle
            className="lx-anim lx-rise-out"
            style={{ ...anim('5s', '-3s'), ...stroke('lx-teal-a') }}
            cx="20.4"
            cy="4.2"
            r="1.2"
            strokeWidth="0.35"
          />
        </g>

        {/* Molecule, top right */}
        <g className="lx-float" style={anim('7s', '-2s')}>
          <Bond d="M402 68L440 96L480 70M440 96L430 138L396 112L402 68" />
          <Atom cx={402} cy={68} r={9} color="lx-emerald" />
          <Atom cx={440} cy={96} r={11} color="lx-coral-a" delay="-1s" />
          <Atom cx={480} cy={70} r={7} color="lx-gold-a" delay="-2s" />
          <Atom cx={430} cy={138} r={8} color="lx-violet" delay="-0.5s" />
          <Atom cx={396} cy={112} r={5.5} color="lx-cyan" delay="-1.5s" />
        </g>

        {/* Molecule, bottom left */}
        <g className="lx-float" style={anim('8s', '-4s')}>
          <Bond d="M72 332L112 358M72 332L44 372M72 332L100 300" />
          <Atom cx={72} cy={332} r={10} color="lx-violet" />
          <Atom cx={112} cy={358} r={7} color="lx-emerald" delay="-1.2s" />
          <Atom cx={44} cy={372} r={8} color="lx-gold-a" delay="-2.2s" />
          <Atom cx={100} cy={300} r={6} color="lx-coral-a" delay="-0.6s" />
        </g>

        {/* Molecule, top left */}
        <g className="lx-float" style={anim('6s', '-1s')}>
          <Bond d="M62 72L100 48M62 72L92 100" />
          <Atom cx={62} cy={72} r={6} color="lx-coral-b" />
          <Atom cx={100} cy={48} r={8} color="lx-cyan" delay="-1.4s" />
          <Atom cx={92} cy={100} r={5} color="lx-gold-a" delay="-0.8s" />
        </g>

        {/* Card: live readings */}
        <g className="lx-float" style={anim('6s', '-1s')}>
          <rect x="14" y="154" width="118" height="76" rx="14" style={fill('lx-ink')} fillOpacity="0.06" />
          <rect
            x="14"
            y="150"
            width="118"
            height="76"
            rx="14"
            style={{ fill: 'var(--lx-card)', stroke: 'var(--lx-card-stroke)' }}
            strokeWidth="1.2"
          />
          <circle cx="34" cy="171" r="7" style={fill('lx-teal-a')} />
          <rect x="48" y="165" width="58" height="5" rx="2.5" style={fill('lx-ink')} fillOpacity="0.2" />
          <rect x="48" y="175" width="36" height="4" rx="2" style={fill('lx-ink')} fillOpacity="0.12" />
          <path d="M26 212H118" style={stroke('lx-ink')} strokeOpacity="0.12" strokeWidth="1" />
          <path
            className="lx-draw"
            style={{ ...stroke('lx-teal-a'), ...anim('5s') }}
            d="M26 208L44 200L58 205L76 192L92 197L118 184"
            pathLength={100}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle className="lx-anim lx-pulse" style={{ ...fill('lx-coral-b'), ...anim('2.4s') }} cx="118" cy="184" r="3" />
        </g>

        {/* Card: approved */}
        <g className="lx-float" style={anim('7.5s', '-3s')}>
          <rect x="392" y="304" width="112" height="56" rx="14" style={fill('lx-ink')} fillOpacity="0.06" />
          <rect
            x="392"
            y="300"
            width="112"
            height="56"
            rx="14"
            style={{ fill: 'var(--lx-card)', stroke: 'var(--lx-card-stroke)' }}
            strokeWidth="1.2"
          />
          <circle
            className="lx-anim lx-ping"
            style={{ ...stroke('lx-emerald'), ...anim('2.4s') }}
            cx="418"
            cy="328"
            r="12"
            strokeWidth="1.6"
          />
          <circle cx="418" cy="328" r="12" style={fill('lx-emerald')} />
          <path
            d="M412.5 328.5L416.5 332.5L424 324"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="438" y="318" width="50" height="5" rx="2.5" style={fill('lx-ink')} fillOpacity="0.2" />
          <rect x="438" y="329" width="32" height="4" rx="2" style={fill('lx-ink')} fillOpacity="0.12" />
        </g>

        {/* Sparkles */}
        <Sparkle x={215} y={52} s={5} color="lx-gold-a" delay="0s" />
        <Sparkle x={352} y={58} s={4} color="lx-cyan" delay="-1s" />
        <Sparkle x={486} y={215} s={5} color="lx-violet" delay="-2s" />
        <Sparkle x={30} y={270} s={4} color="lx-gold-a" delay="-0.6s" />
        <Sparkle x={232} y={372} s={4} color="lx-emerald" delay="-1.6s" />
        <Sparkle x={385} y={262} s={4} color="lx-coral-a" delay="-2.4s" />
      </svg>
    </div>
  );
}