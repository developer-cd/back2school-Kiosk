import { createAsyncThunk } from '@reduxjs/toolkit';
import { http, setHttpAuthToken, toApiError } from '../api/http';

export type ClinicLocationDto = any;
export type ClinicEventDto = any;
export type AppointmentDto = any;

export const fetchLocationsThunk = createAsyncThunk<{ locations: ClinicLocationDto[] }, void>(
  'schedule/fetchLocations',
  async (_, thunkApi) => {
    try {
      const token = (thunkApi.getState() as any)?.auth?.token as string | null | undefined;
      if (!token) return thunkApi.rejectWithValue('Unauthorized');
      setHttpAuthToken(token);
      const { data: resp } = await http.get('/api/locations');
      const data = (resp as any)?.data ?? resp;
      const locations = (data?.locations ?? data?.data?.locations ?? []) as ClinicLocationDto[];
      return { locations };
    } catch (e) {
      return thunkApi.rejectWithValue(toApiError(e).message);
    }
  },
);

export const fetchEventsThunk = createAsyncThunk<{ events: ClinicEventDto[] }, void>(
  'schedule/fetchEvents',
  async (_, thunkApi) => {
    try {
      const token = (thunkApi.getState() as any)?.auth?.token as string | null | undefined;
      if (!token) return thunkApi.rejectWithValue('Unauthorized');
      setHttpAuthToken(token);
      const { data: resp } = await http.get('/api/events');
      const data = (resp as any)?.data ?? resp;
      const events = (data?.events ?? data?.data?.events ?? []) as ClinicEventDto[];
      return { events };
    } catch (e) {
      return thunkApi.rejectWithValue(toApiError(e).message);
    }
  },
);

export const fetchAppointmentsThunk = createAsyncThunk<{ appointments: AppointmentDto[] }, void>(
  'schedule/fetchAppointments',
  async (_, thunkApi) => {
    try {
      const token = (thunkApi.getState() as any)?.auth?.token as string | null | undefined;
      if (!token) return thunkApi.rejectWithValue('Unauthorized');
      setHttpAuthToken(token);
      const { data: resp } = await http.get('/api/appointments');
      const data = (resp as any)?.data ?? resp;
      const appointments = (data?.appointments ?? data?.data?.appointments ?? []) as AppointmentDto[];
      return { appointments };
    } catch (e) {
      return thunkApi.rejectWithValue(toApiError(e).message);
    }
  },
);

export const fetchAppointmentByIdThunk = createAsyncThunk<
  { appointment: AppointmentDto },
  { id: string }
>('schedule/fetchAppointmentById', async ({ id }, thunkApi) => {
  try {
    const token = (thunkApi.getState() as any)?.auth?.token as string | null | undefined;
    if (!token) return thunkApi.rejectWithValue('Unauthorized');
    setHttpAuthToken(token);
    const { data: resp } = await http.get(`/api/appointments/${id}`);
    const data = (resp as any)?.data ?? resp;
    const appt = (data?.appointment ?? data?.data?.appointment ?? data) as AppointmentDto;
    return { appointment: appt };
  } catch (e) {
    return thunkApi.rejectWithValue(toApiError(e).message);
  }
});

export const bookAppointmentsThunk = createAsyncThunk<
  { appointments: AppointmentDto[] },
  {
    appointments: Array<Record<string, any>>;
    mode: 'single' | 'bulk';
  }
>('schedule/bookAppointments', async ({ appointments, mode }, thunkApi) => {
  try {
    const token = (thunkApi.getState() as any)?.auth?.token as string | null | undefined;
    if (!token) return thunkApi.rejectWithValue('Unauthorized');
    setHttpAuthToken(token);

    if (mode === 'bulk') {
      const { data: resp } = await http.post('/api/appointments/bulk', { appointments });
      const data = (resp as any)?.data ?? resp;
      const list = (data?.appointments ?? data?.data?.appointments ?? []) as AppointmentDto[];
      return { appointments: list };
    }

    const { data: resp } = await http.post('/api/appointments', appointments[0]);
    const data = (resp as any)?.data ?? resp;
    const appt = (data?.appointment ?? data?.data?.appointment ?? data) as AppointmentDto;
    return { appointments: [appt] };
  } catch (e) {
    return thunkApi.rejectWithValue(toApiError(e).message);
  }
});

