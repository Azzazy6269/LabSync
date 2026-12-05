import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthLayout } from '../layouts/AuthLayout';
import { MainLayout } from '../layouts/MainLayout';
import { AdminResearchDetailsPage } from '../pages/admin/AdminResearchDetailsPage';
import { CreateAdminPage } from '../pages/admin/CreateAdminPage';
import { ResearchManagementPage } from '../pages/admin/ResearchManagementPage';
import { UsersManagementPage } from '../pages/admin/UsersManagementPage';
import { ForgotPasswordPage } from '../pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from '../pages/auth/ResetPasswordPage';
import { SignInPage } from '../pages/auth/SignInPage';
import { SignUpPage } from '../pages/auth/SignUpPage';
import { VerifyOtpPage } from '../pages/auth/VerifyOtpPage';
import { DashboardPage } from '../pages/dashboard/DashboardPage';
import { ProfilePage } from '../pages/profile/ProfilePage';
import { MyProjectsPage } from '../pages/researcher/MyResearchPage';
import { ProjectDetailsPage } from '../pages/researcher/ResearchDetailsPage';
import { SubmitProposalPage } from '../pages/researcher/SubmitProposalPage';
import { NotFoundPage } from '../pages/status/NotFoundPage';
import { SuspendedPage } from '../pages/status/SuspendedPage';
import { UnauthorizedPage } from '../pages/status/UnauthorizedPage';
import { SupervisedResearchDetailsPage } from '../pages/supervisor/SupervisedResearchDetailsPage';
import { SupervisedResearchPage } from '../pages/supervisor/SupervisedResearchPage';
import { WorkspaceListPage } from '../pages/workspace/WorkspaceListPage';
import { WorkspacePage } from '../pages/workspace/WorkspacePage';
import { ROUTES } from './paths';
import { ProtectedRoute } from './ProtectedRoute';
import { PublicOnlyRoute } from './PublicOnlyRoute';
import { RoleGuard } from './RoleGuard';
import { RagSearchPage } from '../pages/rag/RagSearchPage'


export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicOnlyRoute />}>
          <Route element={<AuthLayout />}>
            <Route path={ROUTES.LOGIN} element={<SignInPage />} />
            <Route path={ROUTES.SIGNUP} element={<SignUpPage />} />
            <Route path={ROUTES.VERIFY_OTP} element={<VerifyOtpPage />} />
            <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
            <Route path={ROUTES.RESET_PASSWORD} element={<ResetPasswordPage />} />
          </Route>
        </Route>

        <Route path={ROUTES.SUSPENDED} element={<SuspendedPage />} />
        <Route path={ROUTES.UNAUTHORIZED} element={<UnauthorizedPage />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
            <Route path={ROUTES.PROFILE} element={<ProfilePage />} />

            <Route element={<RoleGuard allowedRoles={['RESEARCHER']} />}>
              <Route path={ROUTES.RESEARCHER_RESEARCH} element={<MyProjectsPage />} />
              <Route path={ROUTES.RESEARCHER_RESEARCH_DETAILS} element={<ProjectDetailsPage />} />
              <Route path={ROUTES.RESEARCHER_SUBMIT_RESEARCH} element={<SubmitProposalPage />} />
              <Route path={ROUTES.RESEARCHER_WORKSPACES} element={<WorkspaceListPage />} />
              <Route path={ROUTES.RESEARCHER_WORKSPACE} element={<WorkspacePage />} />
            </Route>

            <Route element={<RoleGuard allowedRoles={['SUPERVISOR']} />}>
              <Route path={ROUTES.SUPERVISOR_REVIEWS} element={<SupervisedResearchPage />} />
              <Route path={ROUTES.SUPERVISOR_REVIEW_DETAILS} element={<SupervisedResearchDetailsPage />}/>
              <Route path={ROUTES.SUPERVISOR_WORKSPACES} element={<WorkspaceListPage />} />
              <Route path={ROUTES.SUPERVISOR_WORKSPACE} element={<WorkspacePage />} />
            </Route>

            <Route element={<RoleGuard allowedRoles={['ADMIN']} />}>
              <Route path={ROUTES.ADMIN_USERS} element={<UsersManagementPage />} />
              <Route path={ROUTES.ADMIN_CREATE_ADMIN} element={<CreateAdminPage />} />
              <Route path={ROUTES.ADMIN_RESEARCH} element={<ResearchManagementPage />} />
              <Route path={ROUTES.ADMIN_RESEARCH_DETAILS} element={<AdminResearchDetailsPage />} />
            </Route>

            <Route element={<RoleGuard allowedRoles={['SUPERVISOR','RESEARCHER','MEMBER']} />}>
              <Route path={ROUTES.KNOWLEDGE_BASE} element={<RagSearchPage />} />
            </Route>
          </Route>
        </Route>

        <Route path="/" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};
