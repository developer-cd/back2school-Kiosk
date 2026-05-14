import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type ParentSignupAcknowledgments = {
  fee: boolean;
  noCost: boolean;
  duplication: boolean;
};

export type ParentSignupState = {
  data: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    phoneType: string;
    plannedChildCount: string;
    password: string;
    confirmPassword: string;
    street: string;
    unit: string;
    city: string;
    state: string;
    zipCode: string;
    preferredLanguage: string;
    translationLanguage: string;
    hasAdditionalGuardian: 'yes' | 'no';
    guardian2FirstName: string;
    guardian2LastName: string;
    guardian2Relationship: string;
    guardian2Email: string;
    guardian2Phone: string;
    guardian2PhoneType: string;
  };
  acknowledgments: ParentSignupAcknowledgments;
  otpSent: boolean;
  otpVerified: boolean;
  paymentIntentClientSecret: string | null;
  paymentIntentId: string | null;
};

const initialState: ParentSignupState = {
  data: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    phoneType: '',
    plannedChildCount: '1',
    password: '',
    confirmPassword: '',
    street: '',
    unit: '',
    city: '',
    state: 'FL',
    zipCode: '',
    preferredLanguage: '',
    translationLanguage: 'none',
    hasAdditionalGuardian: 'no',
    guardian2FirstName: '',
    guardian2LastName: '',
    guardian2Relationship: '',
    guardian2Email: '',
    guardian2Phone: '',
    guardian2PhoneType: 'mobile',
  },
  acknowledgments: { fee: false, noCost: false, duplication: false },
  otpSent: false,
  otpVerified: false,
  paymentIntentClientSecret: null,
  paymentIntentId: null,
};

export const parentSignupSlice = createSlice({
  name: 'parentSignup',
  initialState,
  reducers: {
    patchData: (state, action: PayloadAction<Partial<ParentSignupState['data']>>) => {
      state.data = { ...state.data, ...action.payload };
    },
    setAcknowledgments: (state, action: PayloadAction<Partial<ParentSignupAcknowledgments>>) => {
      state.acknowledgments = { ...state.acknowledgments, ...action.payload };
    },
    patchFlags: (
      state,
      action: PayloadAction<
        Partial<
          Pick<
            ParentSignupState,
            'otpSent' | 'otpVerified' | 'paymentIntentClientSecret' | 'paymentIntentId'
          >
        >
      >,
    ) => {
      Object.assign(state, action.payload);
    },
    resetParentSignup: () => initialState,
  },
});

export const { patchData, setAcknowledgments, patchFlags, resetParentSignup } =
  parentSignupSlice.actions;
export const parentSignupReducer = parentSignupSlice.reducer;

