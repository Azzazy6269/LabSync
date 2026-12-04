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
  RESEARCHER_PROJECTS: '/researcher/research',
  RESEARCHER_PROJECT_DETAILS: '/researcher/research/:projectId',
  RESEARCHER_SUBMIT_PROJECT: '/researcher/submit-research',
  SUPERVISOR_REVIEWS: '/supervisor/reviews',
  SUPERVISOR_REVIEW_DETAILS: '/supervisor/reviews/:projectId',
  ADMIN_USERS: '/admin/users',
  ADMIN_CREATE_ADMIN: '/admin/create-admin',
  ADMIN_RESEARCH: '/admin/research',
  ADMIN_RESEARCH_DETAILS: '/admin/research/:projectId',
} as const;

export const getResearcherProjectPath = (projectId: string) =>
  `${ROUTES.RESEARCHER_PROJECTS}/${projectId}`;

export const getSupervisorResearchPath = (projectId: string) =>
  `${ROUTES.SUPERVISOR_REVIEWS}/${projectId}`;

export const getAdminResearchPath = (projectId: string) =>
  `${ROUTES.ADMIN_RESEARCH}/${projectId}`;
