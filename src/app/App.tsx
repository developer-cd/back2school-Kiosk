import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { setHttpAuthToken } from './api/http';
import { meThunk } from './store/authThunks';
import { clearSession } from './store/authSlice';
import { isKioskAllowedUserRole } from './utils/kioskAuthRole';

export default function App() {
  const dispatch = useAppDispatch();
  const token = useAppSelector(s => s.auth.token);
  const loadingMe = useAppSelector(s => s.auth.loadingMe);
  const user = useAppSelector(s => s.auth.user);

  // Keep axios auth header synced.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  React.useEffect(() => {
    setHttpAuthToken(token);
  }, [token]);

  // Load profile after we have a token.
  React.useEffect(() => {
    if (!token) return;
    if (loadingMe) return;
    if (user) return;
    void dispatch(meThunk());
  }, [dispatch, token, loadingMe, user]);

  // Persisted or external sessions: kiosk is parent-only.
  React.useEffect(() => {
    if (!user) return;
    if (isKioskAllowedUserRole(user)) return;
    dispatch(clearSession());
    setHttpAuthToken(null);
  }, [dispatch, user]);

  return <RouterProvider router={router} />;
}
