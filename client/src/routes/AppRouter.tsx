import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthLayout } from '../layouts/AuthLayout';
import { MainLayout } from '../layouts/MainLayout';
import { ForgotPasswordPage } from '../pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from '../pages/auth/ResetPasswordPage';
import { SignInPage } from '../pages/auth/SignInPage';
import { SignUpPage } from '../pages/auth/SignUpPage';
import { VerifyOtpPage } from '../pages/auth/VerifyOtpPage';
import { ProfilePage } from '../pages/profile/ProfilePage';
import { SuspendedPage } from '../pages/status/SuspendedPage';
import { UnauthorizedPage } from '../pages/status/UnauthorizedPage';
import { ROUTES } from './paths';
import { ProtectedRoute } from './ProtectedRoute';
import { PublicOnlyRoute } from './PublicOnlyRoute';
import { RoleGuard } from './RoleGuard';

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
          {/* Every signed-in page lives inside MainLayout (navbar + role-based sidebar). */}
          <Route element={<MainLayout />}>
            <Route path={ROUTES.DASHBOARD} element={<div>Dashboard Page</div>} />
            <Route path={ROUTES.PROFILE} element={<ProfilePage />} />

            <Route element={<RoleGuard allowedRoles={['RESEARCHER']} />}>
              <Route
                path={ROUTES.RESEARCHER_PROJECTS}
                element={<div>Researcher Projects</div>}
              />
            </Route>

            <Route element={<RoleGuard allowedRoles={['SUPERVISOR', 'ADMIN']} />}>
              <Route
                path={ROUTES.SUPERVISOR_REVIEWS}
                element={<div>Supervisor Reviews</div>}
              />
            </Route>

            <Route element={<RoleGuard allowedRoles={['ADMIN']} />}>
              <Route
                path={ROUTES.ADMIN_USERS}
                element={<div>Admin Users Management</div>}
              />
            </Route>
          </Route>
        </Route>

        <Route path="/" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
        <Route path="*" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
      </Routes>
    </BrowserRouter>
  );
};
