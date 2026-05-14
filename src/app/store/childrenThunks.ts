import { createAsyncThunk } from '@reduxjs/toolkit';
import { http, setHttpAuthToken, toApiError } from '../api/http';

export type ChildDto = any;

export const fetchChildrenThunk = createAsyncThunk<{ children: ChildDto[] }, void>(
  'children/fetchAll',
  async (_, thunkApi) => {
    try {
      const token = (thunkApi.getState() as any)?.auth?.token as string | null | undefined;
      if (!token) return thunkApi.rejectWithValue('Unauthorized');
      // On refresh, axios header might not be synced yet. Ensure it before calling protected APIs.
      setHttpAuthToken(token ?? null);
      const { data: resp } = await http.get('/api/children');
      const data = (resp as any)?.data ?? resp;
      const children = (data?.children ?? data?.data?.children ?? []) as ChildDto[];
      return { children };
    } catch (e) {
      return thunkApi.rejectWithValue(toApiError(e).message);
    }
  },
);

export const fetchChildByIdThunk = createAsyncThunk<{ child: ChildDto }, { id: string }>(
  'children/fetchById',
  async ({ id }, thunkApi) => {
    try {
      const token = (thunkApi.getState() as any)?.auth?.token as string | null | undefined;
      if (!token) return thunkApi.rejectWithValue('Unauthorized');
      setHttpAuthToken(token ?? null);
      const { data: resp } = await http.get(`/api/children/${id}`);
      const data = (resp as any)?.data ?? resp;
      const child = (data?.child ?? data?.data?.child ?? data) as ChildDto;
      return { child };
    } catch (e) {
      return thunkApi.rejectWithValue(toApiError(e).message);
    }
  },
);

export const updateChildThunk = createAsyncThunk<
  { child: ChildDto },
  { id: string; updates: Record<string, any> }
>('children/update', async ({ id, updates }, thunkApi) => {
  try {
    const token = (thunkApi.getState() as any)?.auth?.token as string | null | undefined;
    if (!token) return thunkApi.rejectWithValue('Unauthorized');
    setHttpAuthToken(token ?? null);
    const { data: resp } = await http.put(`/api/children/${id}`, updates);
    const data = (resp as any)?.data ?? resp;
    const child = (data?.child ?? data?.data?.child ?? data) as ChildDto;
    return { child };
  } catch (e) {
    return thunkApi.rejectWithValue(toApiError(e).message);
  }
});

