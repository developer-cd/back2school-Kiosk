import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type ToastType = 'success' | 'error' | 'info';

export type AppToast = {
  id: string;
  type: ToastType;
  message: string;
};

export type ToastState = {
  items: AppToast[];
};

const initialState: ToastState = { items: [] };

function makeId() {
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
  return (globalThis.crypto?.randomUUID?.() ?? String(Date.now() + Math.random()));
}

export const toastSlice = createSlice({
  name: 'toasts',
  initialState,
  reducers: {
    addToast: (
      state,
      action: PayloadAction<{ type: ToastType; message: string; id?: string }>,
    ) => {
      const id = action.payload.id ?? makeId();
      state.items.unshift({ id, type: action.payload.type, message: action.payload.message });
      if (state.items.length > 5) state.items = state.items.slice(0, 5);
    },
    removeToast: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(t => t.id !== action.payload);
    },
    clearToasts: state => {
      state.items = [];
    },
  },
});

export const { addToast, removeToast, clearToasts } = toastSlice.actions;
export const toastReducer = toastSlice.reducer;

