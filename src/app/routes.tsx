import React from 'react';
import { createBrowserRouter, Navigate, useNavigate } from 'react-router-dom';
import { KioskDocumentLang } from './i18n/useKioskT';
import { store } from './store/store';
import { logoutThunk } from './store/authThunks';
import { useAppSelector } from './store/hooks';
import KioskWelcome from './pages/KioskWelcome';
import KioskAccountOptions from './pages/KioskAccountOptions';
import KioskLogin from './pages/KioskLogin';
import KioskForgotPassword from './pages/KioskForgotPassword';
import KioskResetCode from './pages/KioskResetCode';
import KioskNewPassword from './pages/KioskNewPassword';
import KioskPreRegistration from './pages/KioskPreRegistration';
import KioskParentRegistration from './pages/KioskParentRegistration';
import KioskSendCode from './pages/KioskSendCode';
import KioskVerification from './pages/KioskVerification';
import KioskPayment from './pages/KioskPayment';
import KioskPaymentConfirmation from './pages/KioskPaymentConfirmation';
import KioskDashboard from './pages/KioskDashboard';
import KioskMyChildren from './pages/KioskMyChildren';
import KioskMyAppointments from './pages/KioskMyAppointments';
import KioskChildProfile from './pages/KioskChildProfile';
import KioskAddChild from './pages/KioskAddChild';
import KioskEditChild from './pages/KioskEditChild';
import KioskAppointmentDetail from './pages/KioskAppointmentDetail';
import KioskSelectChildren from './pages/KioskSelectChildren';
import KioskChildStep1 from './pages/KioskChildStep1';
import KioskChildStep2 from './pages/KioskChildStep2';
import KioskChildStep3 from './pages/KioskChildStep3';
import KioskScheduleAppointment from './pages/KioskScheduleAppointment';
import KioskAppointmentSuccess from './pages/KioskAppointmentSuccess';

type KioskPageKey =
  | 'welcome'
  | 'account-options'
  | 'login'
  | 'forgot-password'
  | 'reset-code'
  | 'new-password'
  | 'pre-registration'
  | 'parent-registration'
  | 'send-code'
  | 'verification'
  | 'payment'
  | 'payment-confirmation'
  | 'dashboard'
  | 'my-children'
  | 'my-appointments'
  | 'child-profile'
  | 'add-child'
  | 'edit-child'
  | 'appointment-detail'
  | 'select-children'
  | 'child-step1'
  | 'child-step2'
  | 'child-step3'
  | 'schedule'
  | 'schedule-from-dashboard'
  | 'success';

const KIOSK_PATH_BY_PAGE: Record<KioskPageKey, string> = {
  welcome: '/kiosk/welcome',
  'account-options': '/kiosk/account-options',
  login: '/kiosk/login',
  'forgot-password': '/kiosk/forgot-password',
  'reset-code': '/kiosk/reset-code',
  'new-password': '/kiosk/new-password',
  'pre-registration': '/kiosk/pre-registration',
  'parent-registration': '/kiosk/parent-registration',
  'send-code': '/kiosk/send-code',
  verification: '/kiosk/verification',
  payment: '/kiosk/payment',
  'payment-confirmation': '/kiosk/payment-confirmation',
  dashboard: '/kiosk/dashboard',
  'my-children': '/kiosk/my-children',
  'my-appointments': '/kiosk/my-appointments',
  'child-profile': '/kiosk/child-profile',
  'add-child': '/kiosk/add-child',
  'edit-child': '/kiosk/edit-child',
  'appointment-detail': '/kiosk/appointment-detail',
  'select-children': '/kiosk/select-children',
  'child-step1': '/kiosk/child-step1',
  'child-step2': '/kiosk/child-step2',
  'child-step3': '/kiosk/child-step3',
  schedule: '/kiosk/schedule',
  'schedule-from-dashboard': '/kiosk/schedule-from-dashboard',
  success: '/kiosk/success',
};

function useKioskOnNavigate() {
  const nav = useNavigate();
  return React.useCallback(
    (page: string) => {
      const key = page as KioskPageKey;
      if (key === 'welcome') {
        // Treat "Logout" buttons that navigate to welcome as a session reset.
        void store.dispatch(logoutThunk());
      }
      const to = KIOSK_PATH_BY_PAGE[key] ?? KIOSK_PATH_BY_PAGE.welcome;
      nav(to);
    },
    [nav],
  );
}

function RequireAuth({ children }: { children: React.ReactNode }) {
  const token = useAppSelector(s => s.auth.token);
  if (!token) return <Navigate to="/kiosk/login" replace />;
  return <>{children}</>;
}

function PublicOnly({ children }: { children: React.ReactNode }) {
  const token = useAppSelector(s => s.auth.token);
  if (token) return <Navigate to="/kiosk/dashboard" replace />;
  return <>{children}</>;
}

function KioskWelcomeRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <PublicOnly>
      <KioskWelcome onNavigate={onNavigate} />
    </PublicOnly>
  );
}
function KioskAccountOptionsRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <PublicOnly>
      <KioskAccountOptions onNavigate={onNavigate} />
    </PublicOnly>
  );
}
function KioskLoginRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <PublicOnly>
      <KioskLogin onNavigate={onNavigate} />
    </PublicOnly>
  );
}
function KioskForgotPasswordRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <PublicOnly>
      <KioskForgotPassword onNavigate={onNavigate} />
    </PublicOnly>
  );
}
function KioskResetCodeRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <PublicOnly>
      <KioskResetCode onNavigate={onNavigate} />
    </PublicOnly>
  );
}
function KioskNewPasswordRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <PublicOnly>
      <KioskNewPassword onNavigate={onNavigate} />
    </PublicOnly>
  );
}
function KioskPreRegistrationRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <PublicOnly>
      <KioskPreRegistration onNavigate={onNavigate} />
    </PublicOnly>
  );
}
function KioskParentRegistrationRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <PublicOnly>
      <KioskParentRegistration onNavigate={onNavigate} />
    </PublicOnly>
  );
}
function KioskSendCodeRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <PublicOnly>
      <KioskSendCode onNavigate={onNavigate} />
    </PublicOnly>
  );
}
function KioskVerificationRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <PublicOnly>
      <KioskVerification onNavigate={onNavigate} />
    </PublicOnly>
  );
}
function KioskPaymentRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <PublicOnly>
      <KioskPayment onNavigate={onNavigate} />
    </PublicOnly>
  );
}
function KioskPaymentConfirmationRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <PublicOnly>
      <KioskPaymentConfirmation onNavigate={onNavigate} />
    </PublicOnly>
  );
}
function KioskDashboardRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <RequireAuth>
      <KioskDashboard onNavigate={onNavigate} />
    </RequireAuth>
  );
}
function KioskMyChildrenRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <RequireAuth>
      <KioskMyChildren onNavigate={onNavigate} />
    </RequireAuth>
  );
}
function KioskMyAppointmentsRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <RequireAuth>
      <KioskMyAppointments onNavigate={onNavigate} />
    </RequireAuth>
  );
}
function KioskChildProfileRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <RequireAuth>
      <KioskChildProfile onNavigate={onNavigate} />
    </RequireAuth>
  );
}
function KioskAddChildRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <RequireAuth>
      <KioskAddChild onNavigate={onNavigate} />
    </RequireAuth>
  );
}
function KioskEditChildRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <RequireAuth>
      <KioskEditChild onNavigate={onNavigate} />
    </RequireAuth>
  );
}
function KioskAppointmentDetailRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <RequireAuth>
      <KioskAppointmentDetail onNavigate={onNavigate} />
    </RequireAuth>
  );
}
function KioskSelectChildrenRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <RequireAuth>
      <KioskSelectChildren onNavigate={onNavigate} />
    </RequireAuth>
  );
}
function KioskChildStep1Route() {
  const onNavigate = useKioskOnNavigate();
  return (
    <RequireAuth>
      <KioskChildStep1 onNavigate={onNavigate} />
    </RequireAuth>
  );
}
function KioskChildStep2Route() {
  const onNavigate = useKioskOnNavigate();
  return (
    <RequireAuth>
      <KioskChildStep2 onNavigate={onNavigate} />
    </RequireAuth>
  );
}
function KioskChildStep3Route() {
  const onNavigate = useKioskOnNavigate();
  return (
    <RequireAuth>
      <KioskChildStep3 onNavigate={onNavigate} />
    </RequireAuth>
  );
}
function KioskScheduleAppointmentRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <RequireAuth>
      <KioskScheduleAppointment onNavigate={onNavigate} />
    </RequireAuth>
  );
}
function KioskScheduleFromDashboardRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <RequireAuth>
      <KioskSelectChildren onNavigate={onNavigate} />
    </RequireAuth>
  );
}
function KioskAppointmentSuccessRoute() {
  const onNavigate = useKioskOnNavigate();
  return (
    <RequireAuth>
      <KioskAppointmentSuccess onNavigate={onNavigate} />
    </RequireAuth>
  );
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/kiosk/welcome" replace />,
  },
  {
    path: '/kiosk',
    element: <KioskDocumentLang />,
    children: [
      { path: 'welcome', element: <KioskWelcomeRoute /> },
      { path: 'account-options', element: <KioskAccountOptionsRoute /> },
      { path: 'login', element: <KioskLoginRoute /> },
      { path: 'forgot-password', element: <KioskForgotPasswordRoute /> },
      { path: 'reset-code', element: <KioskResetCodeRoute /> },
      { path: 'new-password', element: <KioskNewPasswordRoute /> },
      { path: 'pre-registration', element: <KioskPreRegistrationRoute /> },
      { path: 'parent-registration', element: <KioskParentRegistrationRoute /> },
      { path: 'send-code', element: <KioskSendCodeRoute /> },
      { path: 'verification', element: <KioskVerificationRoute /> },
      { path: 'payment', element: <KioskPaymentRoute /> },
      { path: 'payment-confirmation', element: <KioskPaymentConfirmationRoute /> },
      { path: 'dashboard', element: <KioskDashboardRoute /> },
      { path: 'my-children', element: <KioskMyChildrenRoute /> },
      { path: 'my-appointments', element: <KioskMyAppointmentsRoute /> },
      { path: 'child-profile', element: <KioskChildProfileRoute /> },
      { path: 'add-child', element: <KioskAddChildRoute /> },
      { path: 'edit-child', element: <KioskEditChildRoute /> },
      { path: 'appointment-detail', element: <KioskAppointmentDetailRoute /> },
      { path: 'select-children', element: <KioskSelectChildrenRoute /> },
      { path: 'child-step1', element: <KioskChildStep1Route /> },
      { path: 'child-step2', element: <KioskChildStep2Route /> },
      { path: 'child-step3', element: <KioskChildStep3Route /> },
      { path: 'schedule', element: <KioskScheduleAppointmentRoute /> },
      { path: 'schedule-from-dashboard', element: <KioskScheduleFromDashboardRoute /> },
      { path: 'success', element: <KioskAppointmentSuccessRoute /> },
    ],
  },
  {
    path: '*',
    element: (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center p-8">
        <div className="text-center text-[#58595B]">
          <h1 className="mb-4">404 - Not Found</h1>
          <p>The page you are looking for does not exist</p>
        </div>
      </div>
    ),
  },
]);
