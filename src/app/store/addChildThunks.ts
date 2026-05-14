import { createAsyncThunk } from '@reduxjs/toolkit';
import { http, toApiError } from '../api/http';
import { normalizeAssignedServiceTypeFromAssignApi } from '../utils/assignServiceTypeNormalize';

export const assignServiceThunk = createAsyncThunk<
  { hasService: true; assignedServiceType: string } | { hasService: false; message: string },
  {
    /** Kiosk: only school enrollment is collected; backend assigns service from this (and its own rules). */
    qualifyingAnswers: { newToHCSchool: string };
  }
>('addChild/assignService', async ({ qualifyingAnswers }, thunkApi) => {
  try {
    const { data: resp } = await http.post('/api/children/assign-service', { qualifyingAnswers });
    const data = (resp as any)?.data ?? resp;
    if ((data as any)?.hasService === false) {
      return { hasService: false, message: String((data as any)?.message ?? '') };
    }
    return {
      hasService: true,
      assignedServiceType: normalizeAssignedServiceTypeFromAssignApi((data as any)?.assignedServiceType ?? ''),
    };
  } catch (e) {
    return thunkApi.rejectWithValue(toApiError(e).message);
  }
});

export const checkDuplicateChildThunk = createAsyncThunk<
  { exists: boolean },
  { firstName: string; lastName: string; dateOfBirth: string }
>('addChild/checkDuplicate', async (payload, thunkApi) => {
  try {
    // Canonical endpoint in web is /duplicate-check; back-compat /check-duplicate.
    const { data: resp } = await http.post('/api/children/duplicate-check', payload);
    const data = (resp as any)?.data ?? resp;
    return { exists: Boolean((data as any)?.exists) };
  } catch (e) {
    // fallback back-compat
    try {
      const { data: resp2 } = await http.post('/api/children/check-duplicate', payload);
      const data2 = (resp2 as any)?.data ?? resp2;
      return { exists: Boolean((data2 as any)?.exists) };
    } catch (e2) {
      return thunkApi.rejectWithValue(toApiError(e2).message);
    }
  }
});

export const uploadChildFileThunk = createAsyncThunk<
  { fileUrl: string; originalFileName?: string },
  { file: File; folderName?: string }
>('addChild/uploadFile', async ({ file, folderName = 'childRegister' }, thunkApi) => {
  try {
    const form = new FormData();
    form.append('file', file);
    form.append('folderName', folderName);

    const { data: resp } = await http.post('/api/upload', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    const data = (resp as any)?.data ?? resp;
    const fileUrl = String((data as any)?.fileUrl ?? (data as any)?.path ?? '');
    if (!fileUrl) return thunkApi.rejectWithValue('File upload failed.');
    return { fileUrl, originalFileName: file.name };
  } catch (e) {
    return thunkApi.rejectWithValue(toApiError(e).message);
  }
});

export const createChildThunk = createAsyncThunk<any, { payload: any }>(
  'addChild/createChild',
  async ({ payload }, thunkApi) => {
    try {
      const { data: resp } = await http.post('/api/children', payload);
      const data = (resp as any)?.data ?? resp;
      return (data as any)?.child ?? data;
    } catch (e) {
      return thunkApi.rejectWithValue(toApiError(e).message);
    }
  },
);

