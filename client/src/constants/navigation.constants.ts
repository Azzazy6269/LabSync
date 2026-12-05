import {
  ClipboardCheck,
  FilePlus,
  FlaskConical,
  LayoutDashboard,
  MessagesSquare,
  UserPlus,
  UserRound,
  Users,
  Book,
  type LucideIcon,
} from 'lucide-react';
import { ROUTES } from '@/routes/paths';
import type { UserRole } from '@/types/auth.types';

export interface NavItem {
  id: string;
  label: string;
  /** Use when the same page has a different name for a specific role. */
  roleLabels?: Partial<Record<UserRole, string>>;
  to: string;
  icon: LucideIcon;
  /** Keep in sync with the <RoleGuard allowedRoles> of the same route in AppRouter. */
  roles: UserRole[];
}

export interface NavSection {
  id: string;
  label: string;
  items: NavItem[];
}

export const ALL_ROLES: UserRole[] = ['RESEARCHER', 'SUPERVISOR', 'ADMIN', 'MEMBER'];

/**
 * One place to add or remove sidebar pages.
 * A page shows up only for the roles listed in `roles`; empty sections are hidden.
 */
export const NAV_SECTIONS: NavSection[] = [
  {
    id: 'workspace',
    label: 'Workspace',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        roleLabels: { ADMIN: 'Overview' },
        to: ROUTES.DASHBOARD,
        icon: LayoutDashboard,
        roles: ALL_ROLES,
      },
      {
        id: 'projects',
        label: 'My research',
        to: ROUTES.RESEARCHER_RESEARCH,
        icon: FlaskConical,
        roles: ['RESEARCHER'],
      },
      {
        id: 'researcher-workspaces',
        label: 'Workspaces',
        to: ROUTES.RESEARCHER_WORKSPACES,
        icon: MessagesSquare,
        roles: ['RESEARCHER'],
      },
      {
        id: 'submit-project',
        label: 'Submit research',
        to: ROUTES.RESEARCHER_SUBMIT_RESEARCH,
        icon: FilePlus,
        roles: ['RESEARCHER'],
      },
      {
        id: 'knowledgebase',
        label: 'Knowledge Base',
        to: ROUTES.KNOWLEDGE_BASE,
        icon: Book,
        roles: ['SUPERVISOR','RESEARCHER','MEMBER'],
      },
    ],
  },
  {
    id: 'review',
    label: 'Review',
    items: [
      {
        id: 'reviews',
        label: 'Supervised research',
        to: ROUTES.SUPERVISOR_REVIEWS,
        icon: ClipboardCheck,
        roles: ['SUPERVISOR'],
      },
      {
        id: 'supervisor-workspaces',
        label: 'Workspaces',
        to: ROUTES.SUPERVISOR_WORKSPACES,
        icon: MessagesSquare,
        roles: ['SUPERVISOR'],
      },
    ],
  },
  {
    id: 'administration',
    label: 'Administration',
    items: [
      {
        id: 'admin-research',
        label: 'All research',
        to: ROUTES.ADMIN_RESEARCH,
        icon: FlaskConical,
        roles: ['ADMIN'],
      },
      {
        id: 'users',
        label: 'Users',
        to: ROUTES.ADMIN_USERS,
        icon: Users,
        roles: ['ADMIN'],
      },
      {
        id: 'create-admin',
        label: 'Create admin',
        to: ROUTES.ADMIN_CREATE_ADMIN,
        icon: UserPlus,
        roles: ['ADMIN'],
      },
    ],
  },
  {
    id: 'account',
    label: 'Account',
    items: [
      {
        id: 'profile',
        label: 'Profile',
        to: ROUTES.PROFILE,
        icon: UserRound,
        roles: ALL_ROLES,
      },
    ],
  },
];
