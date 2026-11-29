import { ClipboardCheck, FlaskConical, Users, type LucideIcon } from 'lucide-react';
import { APP_NAME } from '@/constants/auth.constants';
import { BrandLogo } from './BrandLogo';
import { LabIllustration } from './LabIllustration'


const HIGHLIGHTS: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: ClipboardCheck,
    title: 'Accounts are approved by people',
    description: 'An administrator reviews every request before it can touch lab data.',
  },
  {
    icon: FlaskConical,
    title: 'Experiments keep a paper trail',
    description: 'Who ran what, on which equipment, and when.',
  },
  {
    icon: Users,
    title: 'Roles that match the bench',
    description: 'Researchers, supervisors and lab members each see what they need.',
  },
];

/** Left half of the auth layout. Light teal paper in light mode, deep ink in dark mode. */
export function AuthBrandPanel() {
  return (
    <aside className="relative hidden border-r border-[#0b1f24]/10 bg-[#e6f2ef] text-[#0b1f24] transition-colors dark:border-white/10 dark:bg-[#0b1f24] dark:text-white lg:block">
      <div className="flex h-full min-h-svh flex-col justify-between gap-10 p-10 xl:p-14">
        <BrandLogo onPanel />

        <div className="space-y-10">
          <div className="max-w-md space-y-4">
            <h2 className="text-balance text-4xl font-semibold leading-tight tracking-tight">
              Every sample, accounted for.
            </h2>
            <p className="leading-relaxed text-[#0b1f24]/70 dark:text-white/70">
              Track experiments, equipment and team access from one workspace built for
              research labs.
            </p>
          </div>

          <LabIllustration className="mx-auto max-w-md" />

          <ul className="max-w-md space-y-5">
            {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-[#0b1f24]/10 text-teal-800 dark:bg-white/10 dark:text-teal-300">
                  <Icon className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-medium">{title}</p>
                  <p className="text-sm text-[#0b1f24]/60 dark:text-white/60">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-sm text-[#0b1f24]/50 dark:text-white/50">
          © {new Date().getFullYear()} {APP_NAME}
        </p>
      </div>
    </aside>
  );
}
