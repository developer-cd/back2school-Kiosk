import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { loginThunk, logoutThunk, meThunk } from './authThunks';

export type AuthState = {
  token: string | null;
  user: any | null;
  loggingIn: boolean;
  loadingMe: boolean;
};

const initialState: AuthState = {
  token: null,
  user: null,
  loggingIn: false,
  loadingMe: false,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSession: (state, action: PayloadAction<{ token: string; user?: any }>) => {
      state.token = action.payload.token;
      state.user = action.payload.user ?? state.user;
    },
    clearSession: state => {
      state.token = null;
      state.user = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loginThunk.pending, state => {
        state.loggingIn = true;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loggingIn = false;
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(loginThunk.rejected, state => {
        state.loggingIn = false;
      });

    builder
      .addCase(meThunk.pending, state => {
        state.loadingMe = true;
      })
      .addCase(meThunk.fulfilled, (state, action) => {
        state.loadingMe = false;
        state.user = action.payload.user;
      })
      .addCase(meThunk.rejected, state => {
        state.loadingMe = false;
      });

    builder.addCase(logoutThunk.fulfilled, state => {
      state.token = null;
      state.user = null;
    });
  },
});

export const { setSession, clearSession } = authSlice.actions;
export const authReducer = authSlice.reducer;

