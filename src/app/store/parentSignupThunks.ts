import { createAsyncThunk } from '@reduxjs/toolkit';
import { http, toApiError } from '../api/http';

export const parentSignupEmailCheckThunk = createAsyncThunk<{ exists: boolean }, { email: string }>(
  'parentSignup/emailCheck',
  async ({ email }, thunkApi) => {
    try {
      const { data: resp } = await http.post('/api/parent-signup/email-check', { email });
      const exists = Boolean((resp as any)?.data?.exists ?? (resp as any)?.exists);
      return { exists };
    } catch (e) {
      return thunkApi.rejectWithValue(toApiError(e).message);
    }
  },
);

export const parentSignupSendOtpThunk = createAsyncThunk<
  { sent: boolean },
  { email: string; phone: string }
>('parentSignup/sendOtp', async ({ email, phone }, thunkApi) => {
  try {
    const { data: resp } = await http.post('/api/parent-signup/send-otp', { email, phone });
    const sent = Boolean((resp as any)?.data?.sent ?? (resp as any)?.sent);
    return { sent };
  } catch (e) {
    return thunkApi.rejectWithValue(toApiError(e).message);
  }
});

export const parentSignupVerifyOtpThunk = createAsyncThunk<
  { verified: boolean },
  { email: string; otp: string }
>('parentSignup/verifyOtp', async ({ email, otp }, thunkApi) => {
  try {
    const { data: resp } = await http.post('/api/parent-signup/verify-otp', { email, otp });
    const verified = Boolean((resp as any)?.data?.verified ?? (resp as any)?.verified);
    return { verified };
  } catch (e) {
    return thunkApi.rejectWithValue(toApiError(e).message);
  }
});

export const parentSignupResendOtpThunk = createAsyncThunk<
  { sent: boolean },
  { email: string; phone: string }
>('parentSignup/resendOtp', async ({ email, phone }, thunkApi) => {
  try {
    const { data: resp } = await http.post('/api/parent-signup/resend-otp', { email, phone });
    const sent = Boolean((resp as any)?.data?.sent ?? (resp as any)?.sent);
    return { sent };
  } catch (e) {
    return thunkApi.rejectWithValue(toApiError(e).message);
  }
});

export const parentSignupCreatePaymentIntentThunk = createAsyncThunk<
  { clientSecret: string },
  { email: string; amount?: number; currency?: string }
>('parentSignup/createPaymentIntent', async (payload, thunkApi) => {
  try {
    const { data: resp } = await http.post('/api/parent-signup/stripe/payment-intent', payload);
    const clientSecret = (resp as any)?.data?.clientSecret ?? (resp as any)?.clientSecret;
    if (!clientSecret || typeof clientSecret !== 'string') {
      return thunkApi.rejectWithValue('Could not start payment.');
    }
    return { clientSecret };
  } catch (e) {
    return thunkApi.rejectWithValue(toApiError(e).message);
  }
});

export const parentSignupConfirmPaymentThunk = createAsyncThunk<
  { ok: boolean; saved: boolean; paymentId: string },
  { paymentIntentId: string }
>('parentSignup/confirmPayment', async ({ paymentIntentId }, thunkApi) => {
  try {
    const { data: resp } = await http.post('/api/parent-signup/confirm-payment', { paymentIntentId });
    const data = (resp as any)?.data ?? resp;
    return {
      ok: Boolean(data?.ok),
      saved: Boolean(data?.saved),
      paymentId: String(data?.paymentId ?? ''),
    };
  } catch (e) {
    return thunkApi.rejectWithValue(toApiError(e).message);
  }
});

export const parentSignupFinalizeThunk = createAsyncThunk<
  { token: string; user: any },
  { paymentIntentId: string; password: string; profile: any }
>('parentSignup/finalize', async (payload, thunkApi) => {
  try {
    const { data: resp } = await http.post('/api/parent-signup/finalize', payload);
    const data = (resp as any)?.data ?? resp;
    const token = data?.token;
    const user = data?.user;
    if (!token || typeof token !== 'string') return thunkApi.rejectWithValue('Signup failed.');
    return { token, user };
  } catch (e) {
    return thunkApi.rejectWithValue(toApiError(e).message);
  }
});

