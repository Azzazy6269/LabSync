import type { UserRole, UserStatus } from '@/types/auth.types';

export const APP_NAME = 'LabSync';
export const OTP_LENGTH = 6;
export const OTP_RESEND_SECONDS = 60;

export type Tone = 'success' | 'warning' | 'danger' | 'neutral';

export const TONE_CLASSES: Record<Tone, string> = {
  success:
    'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  warning:
    'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  danger: 'border-destructive/30 bg-destructive/10 text-destructive',
  neutral: 'border-border bg-muted text-muted-foreground',
};

export const ROLE_META: Record<UserRole, { label: string; description: string }> = {
  RESEARCHER: {
    label: 'Researcher',
    description: 'Run experiments, log results and request equipment.',
  },
  SUPERVISOR: {
    label: 'Supervisor',
    description: 'Review your team’s work and sign off on results.',
  },
  MEMBER: {
    label: 'Lab member',
    description: 'Support day-to-day lab operations and shared resources.',
  },
  ADMIN: {
    label: 'Administrator',
    description: 'Manage users, approvals and lab settings.',
  },
};

// ADMIN is intentionally not selectable at sign up.
export const SIGNUP_ROLES: UserRole[] = ['RESEARCHER', 'SUPERVISOR', 'MEMBER'];

export const STATUS_META: Record<
  UserStatus,
  { label: string; description: string; tone: Tone }
> = {
  PENDING_ADMIN_APPROVAL: {
    label: 'Awaiting approval',
    description:
      'An administrator is still reviewing your account. Some features stay locked until it is approved.',
    tone: 'warning',
  },
  APPROVED: {
    label: 'Approved',
    description: 'Your account is active.',
    tone: 'success',
  },
  SUSPENDED: {
    label: 'Suspended',
    description:
      'Your account is suspended. Contact a lab administrator to restore access.',
    tone: 'danger',
  },
  REJECTED: {
    label: 'Rejected',
    description:
      'Your access request was rejected. Contact a lab administrator if you think this is a mistake.',
    tone: 'danger',
  },
};
