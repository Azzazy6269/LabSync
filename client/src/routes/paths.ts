export const ROUTES = {
  // Public / Auth
  LOGIN: '/login',
  SIGNUP: '/signup',
  VERIFY_OTP: '/verify-otp',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',

  // Account Status & Errors
  SUSPENDED: '/suspended',
  UNAUTHORIZED: '/unauthorized',

  // Protected (Shared)
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',

  // Role-Specific Examples
  RESEARCHER_RESEARCH: '/researcher/research',
  RESEARCHER_RESEARCH_DETAILS: '/researcher/research/:projectId',
  RESEARCHER_SUBMIT_RESEARCH: '/researcher/submit-research',
  RESEARCHER_WORKSPACES: '/researcher/workspaces',
  RESEARCHER_WORKSPACE: '/researcher/workspaces/:projectId',
  SUPERVISOR_REVIEWS: '/supervisor/reviews',
  SUPERVISOR_REVIEW_DETAILS: '/supervisor/reviews/:projectId',
  SUPERVISOR_WORKSPACES: '/supervisor/workspaces',
  SUPERVISOR_WORKSPACE: '/supervisor/workspaces/:projectId',
  ADMIN_USERS: '/admin/users',
  ADMIN_CREATE_ADMIN: '/admin/create-admin',
  ADMIN_RESEARCH: '/admin/research',
  ADMIN_RESEARCH_DETAILS: '/admin/research/:projectId',
  KNOWLEDGE_BASE: '/knowledge-base',
} as const;

export const getResearcherResearchPath = (projectId: string) =>
  `${ROUTES.RESEARCHER_RESEARCH}/${projectId}`;

export const getSupervisorResearchPath = (projectId: string) =>
  `${ROUTES.SUPERVISOR_REVIEWS}/${projectId}`;

export const getAdminResearchPath = (projectId: string) =>
  `${ROUTES.ADMIN_RESEARCH}/${projectId}`;

export const getResearcherWorkspacePath = (projectId: string) =>
  `${ROUTES.RESEARCHER_WORKSPACES}/${projectId}`;

export const getSupervisorWorkspacePath = (projectId: string) =>
  `${ROUTES.SUPERVISOR_WORKSPACES}/${projectId}`;
