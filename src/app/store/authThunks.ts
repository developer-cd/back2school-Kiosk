import { createAsyncThunk } from '@reduxjs/toolkit';
import { http, setHttpAuthToken, toApiError } from '../api/http';
import { isKioskAllowedUserRole } from '../utils/kioskAuthRole';

type LoginArgs = { email: string; password: string };

/** `loginThunk` rejects with this when credentials work but account is not a parent (kiosk is parent-only). */
export const KIOSK_LOGIN_PARENT_ONLY = 'KIOSK_LOGIN_PARENT_ONLY';
/** Profile load failed after login (token was cleared). */
export const KIOSK_LOGIN_ME_FAILED = 'KIOSK_LOGIN_ME_FAILED';

export const loginThunk = createAsyncThunk<{ token: string; user: any }, LoginArgs>(
  'auth/login',
  async ({ email, password }, thunkApi) => {
    try {
      const { data: resp } = await http.post('/api/auth/login', {
        email,
        password,
        platform: 'kiosk',
      });
      const token = (resp as any)?.data?.token ?? (resp as any)?.token;
      if (!token || typeof token !== 'string') {
        return thunkApi.rejectWithValue('Login failed.');
      }
      setHttpAuthToken(token);
      try {
        const { data: meResp } = await http.get('/api/auth/me');
        const user = (meResp as any)?.data?.user ?? (meResp as any)?.user ?? null;
        if (!user) {
          setHttpAuthToken(null);
          return thunkApi.rejectWithValue(KIOSK_LOGIN_ME_FAILED);
        }
        if (!isKioskAllowedUserRole(user)) {
          setHttpAuthToken(null);
          return thunkApi.rejectWithValue(KIOSK_LOGIN_PARENT_ONLY);
        }
        return { token, user };
      } catch (e) {
        setHttpAuthToken(null);
        return thunkApi.rejectWithValue(toApiError(e).message);
      }
    } catch (e) {
      return thunkApi.rejectWithValue(toApiError(e).message);
    }
  },
);

export const meThunk = createAsyncThunk<{ user: any }, void>(
  'auth/me',
  async (_, thunkApi) => {
    try {
      const { data: resp } = await http.get('/api/auth/me');
      const user = (resp as any)?.data?.user ?? (resp as any)?.user ?? null;
      if (!user) return thunkApi.rejectWithValue('Failed to load profile.');
      return { user };
    } catch (e) {
      return thunkApi.rejectWithValue(toApiError(e).message);
    }
  },
);

export const logoutThunk = createAsyncThunk<void, void>(
  'auth/logout',
  async (_, thunkApi) => {
    try {
      await http.post('/api/auth/logout');
    } catch {
      // ignore - still clear local session
    }
    setHttpAuthToken(null);
    void thunkApi.dispatch({ type: 'kiosk/clearAfterLogout' });
  },
);

