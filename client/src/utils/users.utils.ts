import type { UserActionKey } from '@/constants/users.constants';
import type { AccountStatus } from '@/types/users.types';

const ACTIONS_BY_STATUS: Record<AccountStatus, UserActionKey[]> = {
  PENDING_ADMIN_APPROVAL: ['approve', 'reject'],
  APPROVED: ['suspend'],
  SUSPENDED: ['reactivate'],
  REJECTED: ['approve'],
};

/** Status changes that make sense for the account's current status (delete is separate). */
export const getStatusActions = (status?: AccountStatus): UserActionKey[] =>
  status ? ACTIONS_BY_STATUS[status] : [];
