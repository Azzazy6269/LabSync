import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthLayout } from '../layouts/AuthLayout';
import { ForgotPasswordPage } from '../pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from '../pages/auth/ResetPasswordPage';
import { SignInPage } from '../pages/auth/SignInPage';
import { SignUpPage } from '../pages/auth/SignUpPage';
import { VerifyOtpPage } from '../pages/auth/VerifyOtpPage';
import { ProfilePage } from '../pages/profile/ProfilePage';
import { ROUTES } from './paths';
import { ProtectedRoute } from './ProtectedRoute';
import { PublicOnlyRoute } from './PublicOnlyRoute';
import { RoleGuard } from './RoleGuard';

// TODO: replace these placeholders with real pages (e.g. ../pages/status/SuspendedPage).
const SuspendedPage = () => <div>Your account is suspended.</div>;
const UnauthorizedPage = () => <div>You don’t have access to this page.</div>;

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/**Authentication Routes */}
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
          <Route path={ROUTES.DASHBOARD} element={<div>Dashboard Page</div>} />
          <Route path={ROUTES.PROFILE} element={<ProfilePage />} />

      {/**Researcher Routes */}    
          <Route element={<RoleGuard allowedRoles={['RESEARCHER']} />}>
            <Route
              path={ROUTES.RESEARCHER_PROJECTS}
              element={<div>Researcher Projects</div>}
            />
          </Route>

      {/**Supervisor Routes */}
          <Route element={<RoleGuard allowedRoles={['SUPERVISOR']} />}>
            <Route
              path={ROUTES.SUPERVISOR_REVIEWS}
              element={<div>Supervisor Reviews</div>}
            />
          </Route>

      {/**Admin Routes */}       
          <Route element={<RoleGuard allowedRoles={['ADMIN']} />}>
            <Route
              path={ROUTES.ADMIN_USERS}
              element={<div>Admin Users Management</div>}
            />
          </Route>

          {/**Member Routes */}       
          <Route element={<RoleGuard allowedRoles={['MEMBER']} />}>
            <Route
              path={ROUTES.LabSync_AI}
              element={<div>Admin Users Management</div>}
            />
          </Route>
          
        </Route>


        <Route path="/" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
        <Route path="*" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
      </Routes>
    </BrowserRouter>
  );
};
