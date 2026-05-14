import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  bookAppointmentsThunk,
  fetchAppointmentByIdThunk,
  fetchAppointmentsThunk,
  fetchEventsThunk,
  fetchLocationsThunk,
  type AppointmentDto,
  type ClinicEventDto,
  type ClinicLocationDto,
} from './scheduleThunks';

export type ScheduleState = {
  locations: ClinicLocationDto[];
  events: ClinicEventDto[];
  appointments: AppointmentDto[];
  appointmentDetail: AppointmentDto | null;
  loading: boolean;
  booking: boolean;
  loadingAppointmentDetail: boolean;

  scheduleMode: 'single' | 'all';
  selectedChildIds: string[];
  selectedEventId: string | null;
  selectedTimeSlot: string | null;
  selectedAppointmentId: string | null;

  lastBookedConfirmationNumber: string | null;
  lastBookedAppointmentIds: string[];
};

const initialState: ScheduleState = {
  locations: [],
  events: [],
  appointments: [],
  appointmentDetail: null,
  loading: false,
  booking: false,
  loadingAppointmentDetail: false,

  scheduleMode: 'single',
  selectedChildIds: [],
  selectedEventId: null,
  selectedTimeSlot: null,
  selectedAppointmentId: null,

  lastBookedConfirmationNumber: null,
  lastBookedAppointmentIds: [],
};

export const scheduleSlice = createSlice({
  name: 'schedule',
  initialState,
  reducers: {
    setScheduleSelection: (
      state,
      action: PayloadAction<Partial<Pick<ScheduleState, 'scheduleMode' | 'selectedChildIds'>>>,
    ) => {
      Object.assign(state, action.payload);
    },
    selectEvent: (state, action: PayloadAction<string | null>) => {
      state.selectedEventId = action.payload;
      state.selectedTimeSlot = null;
    },
    selectTimeSlot: (state, action: PayloadAction<string | null>) => {
      state.selectedTimeSlot = action.payload;
    },
    setSelectedAppointmentId: (state, action: PayloadAction<string | null>) => {
      state.selectedAppointmentId = action.payload;
    },
    resetScheduleFlow: state => {
      state.scheduleMode = 'single';
      state.selectedChildIds = [];
      state.selectedEventId = null;
      state.selectedTimeSlot = null;
      state.selectedAppointmentId = null;
      state.lastBookedConfirmationNumber = null;
      state.lastBookedAppointmentIds = [];
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchLocationsThunk.pending, state => {
        state.loading = true;
      })
      .addCase(fetchLocationsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.locations = action.payload.locations ?? [];
      })
      .addCase(fetchLocationsThunk.rejected, state => {
        state.loading = false;
      });

    builder
      .addCase(fetchEventsThunk.pending, state => {
        state.loading = true;
      })
      .addCase(fetchEventsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.events = action.payload.events ?? [];
      })
      .addCase(fetchEventsThunk.rejected, state => {
        state.loading = false;
      });

    builder
      .addCase(fetchAppointmentsThunk.pending, state => {
        state.loading = true;
      })
      .addCase(fetchAppointmentsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.appointments = action.payload.appointments ?? [];
      })
      .addCase(fetchAppointmentsThunk.rejected, state => {
        state.loading = false;
      });

    builder
      .addCase(fetchAppointmentByIdThunk.pending, state => {
        state.loadingAppointmentDetail = true;
        state.appointmentDetail = null;
      })
      .addCase(fetchAppointmentByIdThunk.fulfilled, (state, action) => {
        state.loadingAppointmentDetail = false;
        state.appointmentDetail = action.payload.appointment ?? null;
      })
      .addCase(fetchAppointmentByIdThunk.rejected, state => {
        state.loadingAppointmentDetail = false;
      });

    builder
      .addCase(bookAppointmentsThunk.pending, state => {
        state.booking = true;
        state.lastBookedConfirmationNumber = null;
        state.lastBookedAppointmentIds = [];
      })
      .addCase(bookAppointmentsThunk.fulfilled, (state, action) => {
        state.booking = false;
        const list = action.payload.appointments ?? [];
        const ids = list
          .map(a => String((a as any)?.id ?? (a as any)?._id ?? ''))
          .filter(Boolean);
        state.lastBookedAppointmentIds = ids;
        state.lastBookedConfirmationNumber = String(
          (list[0] as any)?.confirmationNumber ?? (list[0] as any)?.confirmation ?? '',
        ) || null;
      })
      .addCase(bookAppointmentsThunk.rejected, state => {
        state.booking = false;
      });
  },
});

export const { setScheduleSelection, selectEvent, selectTimeSlot, setSelectedAppointmentId, resetScheduleFlow } =
  scheduleSlice.actions;
export const scheduleReducer = scheduleSlice.reducer;

