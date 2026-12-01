import { Ban, RotateCcw, Trash2, UserCheck, UserX, type LucideIcon } from 'lucide-react';
import type { UserRole } from '@/types/auth.types';
import type { AccountStatus, UserFilterRole } from '@/types/users.types';

export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 20, 50];

/** Short role names used across the users pages. */
export const ROLE_LABELS: Record<UserRole, string> = {
  ADMIN: 'Admin',
  SUPERVISOR: 'Supervisor',
  RESEARCHER: 'Researcher',
  MEMBER: 'Member',
};

/** Values the backend accepts for the `role` filter. */
export const ROLE_FILTER_VALUES: UserFilterRole[] = ['ADMIN', 'SUPERVISOR', 'RESEARCHER', 'MEMBER'];

export const STATUS_VALUES: AccountStatus[] = [
  'PENDING_ADMIN_APPROVAL',
  'APPROVED',
  'SUSPENDED',
  'REJECTED',
];

export const ROLE_FILTER_OPTIONS: { value: UserFilterRole | undefined; label: string }[] = [
  { value: undefined, label: 'All roles' },
  { value: 'ADMIN', label: ROLE_LABELS.ADMIN },
  { value: 'SUPERVISOR', label: ROLE_LABELS.SUPERVISOR },
  { value: 'RESEARCHER', label: ROLE_LABELS.RESEARCHER },
  { value: 'MEMBER', label: ROLE_LABELS.MEMBER },
];

export const STATUS_TABS: { value: AccountStatus | undefined; label: string }[] = [
  { value: undefined, label: 'All users' },
  { value: 'PENDING_ADMIN_APPROVAL', label: 'Pending' },
  { value: 'APPROVED', label: 'Approved' },
  { value: 'SUSPENDED', label: 'Suspended' },
  { value: 'REJECTED', label: 'Rejected' },
];

/** The update endpoint does not accept MEMBER, so it is not offered in the edit form. */
export type EditableRole = Exclude<UserRole, 'MEMBER'>;
export const EDITABLE_ROLES: EditableRole[] = ['RESEARCHER', 'SUPERVISOR', 'ADMIN'];

export type UserActionKey = 'approve' | 'reject' | 'suspend' | 'reactivate' | 'delete';

export interface UserActionConfig {
  label: string;
  icon: LucideIcon;
  /** When set, the action changes the account status. Otherwise it deletes the user. */
  targetStatus?: AccountStatus;
  /** Destructive actions are disabled on your own account. */
  destructive: boolean;
  confirmTitle: string;
  confirmLabel: string;
  confirmDescription: (name: string) => string;
  successMessage: (name: string) => string;
}

export const USER_ACTIONS: Record<UserActionKey, UserActionConfig> = {
  approve: {
    label: 'Approve',
    icon: UserCheck,
    targetStatus: 'APPROVED',
    destructive: false,
    confirmTitle: 'Approve this account?',
    confirmLabel: 'Approve',
    confirmDescription: (name) => `${name} will be able to sign in and use the workspace.`,
    successMessage: (name) => `${name} was approved.`,
  },
  reject: {
    label: 'Reject',
    icon: UserX,
    targetStatus: 'REJECTED',
    destructive: true,
    confirmTitle: 'Reject this request?',
    confirmLabel: 'Reject',
    confirmDescription: (name) => `${name} will not be able to sign in. You can approve the account later.`,
    successMessage: (name) => `${name}’s request was rejected.`,
  },
  suspend: {
    label: 'Suspend',
    icon: Ban,
    targetStatus: 'SUSPENDED',
    destructive: true,
    confirmTitle: 'Suspend this account?',
    confirmLabel: 'Suspend',
    confirmDescription: (name) => `${name} will lose access until you reactivate the account.`,
    successMessage: (name) => `${name} was suspended.`,
  },
  reactivate: {
    label: 'Reactivate',
    icon: RotateCcw,
    targetStatus: 'APPROVED',
    destructive: false,
    confirmTitle: 'Reactivate this account?',
    confirmLabel: 'Reactivate',
    confirmDescription: (name) => `${name} will get their access back.`,
    successMessage: (name) => `${name} was reactivated.`,
  },
  delete: {
    label: 'Delete user',
    icon: Trash2,
    destructive: true,
    confirmTitle: 'Delete this user?',
    confirmLabel: 'Delete',
    confirmDescription: (name) => `${name}’s account will be removed permanently. This can’t be undone.`,
    successMessage: (name) => `${name} was deleted.`,
  },
};
