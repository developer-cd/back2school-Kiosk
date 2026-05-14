import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type KioskLanguage = 'en' | 'es';

export type KioskState = {
  language: KioskLanguage;
};

const initialState: KioskState = {
  language: 'en',
};

export const kioskSlice = createSlice({
  name: 'kiosk',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<KioskLanguage>) => {
      state.language = action.payload;
    },
  },
});

export const { setLanguage } = kioskSlice.actions;
export const kioskReducer = kioskSlice.reducer;

