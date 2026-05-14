import { createAsyncThunk } from '@reduxjs/toolkit';
import { http, toApiError } from '../api/http';

export const forgotPasswordThunk = createAsyncThunk<
  { ok: boolean; tempPassword?: string },
  { email: string }
>('password/forgot', async ({ email }, thunkApi) => {
  try {
    const { data: resp } = await http.post('/api/password/forgot-password', { email });
    const data = (resp as any)?.data ?? resp;
    return {
      ok: Boolean((data as any)?.ok),
      tempPassword:
        typeof (data as any)?.tempPassword === 'string' ? (data as any).tempPassword : undefined,
    };
  } catch (e) {
    return thunkApi.rejectWithValue(toApiError(e).message);
  }
});

