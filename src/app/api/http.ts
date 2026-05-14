import axios, { type AxiosError, type AxiosInstance } from 'axios';
import { KIOSK_CONFIG } from '../config';

function normalizeApiBaseUrl(input: string) {
  // Accept values like:
  // - https://host
  // - https://host/
  // - https://host/api
  // - https://host//api
  let s = String(input || '').trim();
  if (!s) return 'http://localhost:5000';
  s = s.replace(/\/+$/, ''); // trim trailing slashes
  s = s.replace(/\/+api$/, ''); // if user includes /api, strip it (we prefix /api in endpoints)
  s = s.replace(/\/+$/, '');
  return s;
}

const DEFAULT_BASE_URL = normalizeApiBaseUrl(
  KIOSK_CONFIG.API_BASE_URL || 'http://localhost:5000',
);

export const http: AxiosInstance = axios.create({
  baseURL: DEFAULT_BASE_URL,
  timeout: 30_000,
  withCredentials: true,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

export function setHttpAuthToken(token: string | null) {
  if (token) http.defaults.headers.common.Authorization = `Bearer ${token}`;
  else delete http.defaults.headers.common.Authorization;
}

export type ApiError = {
  status?: number;
  message: string;
  code?: string;
  raw?: unknown;
};

export function toApiError(err: unknown): ApiError {
  if (axios.isAxiosError(err)) {
    const e = err as AxiosError<any>;
    const status = e.response?.status;
    const message =
      (typeof e.response?.data?.message === 'string' && e.response?.data?.message) ||
      (typeof e.response?.data?.error === 'string' && e.response?.data?.error) ||
      (typeof e.message === 'string' && e.message) ||
      'Request failed';
    const code = typeof e.code === 'string' ? e.code : undefined;
    return { status, message, code, raw: e.response?.data };
  }
  return { message: 'Something went wrong', raw: err };
}

