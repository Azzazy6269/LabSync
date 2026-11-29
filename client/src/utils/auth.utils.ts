import { AxiosError } from 'axios';
import type { Location } from 'react-router-dom';
import type { ApiErrorResponse } from '@/types/auth.types';

/** State we pass between auth pages through react-router `navigate(..., { state })`. */
export interface AuthLocationState {
  from?: string | Location;
  notice?: string;
  email?: string;
}

export const getLocationState = (state: unknown): AuthLocationState =>
  state && typeof state === 'object' ? (state as AuthLocationState) : {};

export const getInitials = (name: string): string =>
  name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || '?';

export const maskNationalId = (id: string): string =>
  id.length < 14 ? id : `${id.slice(0, 3)}${'•'.repeat(8)}${id.slice(-3)}`;

export const formatDate = (iso?: string): string => {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
};

export const formatCountdown = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const rest = String(seconds % 60).padStart(2, '0');
  return `${minutes}:${rest}`;
};

export const getFieldErrors = (
  error: unknown
): Record<string, string[]> | undefined => {
  if (error instanceof AxiosError) {
    return (error.response?.data as ApiErrorResponse | undefined)?.errors;
  }
  return undefined;
};

export interface PasswordRequirement {
  id: string;
  label: string;
  test: (value: string) => boolean;
}

export const PASSWORD_REQUIREMENTS: PasswordRequirement[] = [
  { id: 'length', label: 'At least 8 characters', test: (v) => v.length >= 8 },
  { id: 'lower', label: 'A lowercase letter', test: (v) => /[a-z]/.test(v) },
  { id: 'upper', label: 'An uppercase letter', test: (v) => /[A-Z]/.test(v) },
  { id: 'number', label: 'A number', test: (v) => /[0-9]/.test(v) },
  { id: 'symbol', label: 'A symbol such as ! or #', test: (v) => /[^A-Za-z0-9]/.test(v) },
];

export interface PasswordStrength {
  /** 0 = empty, 1 = weak, 2 = fair, 3 = good, 4 = strong */
  score: 0 | 1 | 2 | 3 | 4;
  label: string;
}

export const getPasswordStrength = (password: string): PasswordStrength => {
  if (!password) return { score: 0, label: '' };
  const passed = PASSWORD_REQUIREMENTS.filter((r) => r.test(password)).length;
  if (passed <= 2) return { score: 1, label: 'Weak' };
  if (passed === 3) return { score: 2, label: 'Fair' };
  if (passed === 4) return { score: 3, label: 'Good' };
  return { score: 4, label: 'Strong' };
};
