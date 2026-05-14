import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  assignServiceThunk,
  checkDuplicateChildThunk,
  createChildThunk,
  uploadChildFileThunk,
} from './addChildThunks';

export type AddChildStep1 = {
  hasPrivateInsurance: 'no' | 'yes' | 'not-sure' | '';
  healthcareCoverage: string;
  otherHealthcareDetails: string;
  acknowledgment: boolean;
};

export type AddChildStep2 = {
  schoolEnrollment: string;
  vaccineStatus: string;
  hasDH680: string;
  assignedServiceType: string | null;
  noServiceRequired: boolean;
  noServiceMessage: string | null;
};

export type AddChildStep3 = {
  relationship: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  race: string;
  ethnicity: string;
  zipCode: string;
  schoolType: string;
  schoolName: string;
  grade: string;
  hasAllergies: string;
  allergyDetails: string;
  uploadedFileName: string | null;
  uploadedFileUrl: string | null;
};

export type AddChildState = {
  step1: AddChildStep1;
  step2: AddChildStep2;
  step3: AddChildStep3;
  uploadingFile: boolean;
  submitting: boolean;
};

const initialState: AddChildState = {
  step1: {
    hasPrivateInsurance: '',
    healthcareCoverage: '',
    otherHealthcareDetails: '',
    acknowledgment: false,
  },
  step2: {
    schoolEnrollment: '',
    vaccineStatus: '',
    hasDH680: '',
    assignedServiceType: null,
    noServiceRequired: false,
    noServiceMessage: null,
  },
  step3: {
    relationship: '',
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    race: '',
    ethnicity: '',
    zipCode: '',
    schoolType: '',
    schoolName: '',
    grade: '',
    hasAllergies: '',
    allergyDetails: '',
    uploadedFileName: null,
    uploadedFileUrl: null,
  },
  uploadingFile: false,
  submitting: false,
};

export const addChildSlice = createSlice({
  name: 'addChild',
  initialState,
  reducers: {
    patchStep1: (state, action: PayloadAction<Partial<AddChildStep1>>) => {
      state.step1 = { ...state.step1, ...action.payload };
    },
    patchStep2: (state, action: PayloadAction<Partial<AddChildStep2>>) => {
      state.step2 = { ...state.step2, ...action.payload };
    },
    patchStep3: (state, action: PayloadAction<Partial<AddChildStep3>>) => {
      state.step3 = { ...state.step3, ...action.payload };
    },
    resetAddChild: () => initialState,
  },
  extraReducers: builder => {
    builder
      .addCase(assignServiceThunk.pending, state => {
        state.submitting = true;
        state.step2.noServiceRequired = false;
        state.step2.noServiceMessage = null;
        state.step2.assignedServiceType = null;
      })
      .addCase(assignServiceThunk.fulfilled, (state, action) => {
        state.submitting = false;
        if (action.payload.hasService) {
          state.step2.assignedServiceType = action.payload.assignedServiceType;
          state.step2.noServiceRequired = false;
          state.step2.noServiceMessage = null;
        } else {
          state.step2.assignedServiceType = null;
          state.step2.noServiceRequired = true;
          state.step2.noServiceMessage = action.payload.message || null;
        }
      })
      .addCase(assignServiceThunk.rejected, state => {
        state.submitting = false;
      });

    builder
      .addCase(uploadChildFileThunk.pending, state => {
        state.uploadingFile = true;
      })
      .addCase(uploadChildFileThunk.fulfilled, (state, action) => {
        state.uploadingFile = false;
        state.step3.uploadedFileName = action.payload.originalFileName ?? null;
        state.step3.uploadedFileUrl = action.payload.fileUrl;
      })
      .addCase(uploadChildFileThunk.rejected, state => {
        state.uploadingFile = false;
      });

    builder
      .addCase(checkDuplicateChildThunk.pending, state => {
        state.submitting = true;
      })
      .addCase(checkDuplicateChildThunk.fulfilled, state => {
        state.submitting = false;
      })
      .addCase(checkDuplicateChildThunk.rejected, state => {
        state.submitting = false;
      });

    builder
      .addCase(createChildThunk.pending, state => {
        state.submitting = true;
      })
      .addCase(createChildThunk.fulfilled, state => {
        state.submitting = false;
      })
      .addCase(createChildThunk.rejected, state => {
        state.submitting = false;
      });
  },
});

export const { patchStep1, patchStep2, patchStep3, resetAddChild } = addChildSlice.actions;
export const addChildReducer = addChildSlice.reducer;

