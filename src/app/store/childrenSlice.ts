import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { loginThunk, logoutThunk } from './authThunks';
import {
  fetchChildByIdThunk,
  fetchChildrenThunk,
  type ChildDto,
  updateChildThunk,
} from './childrenThunks';

export type ChildrenState = {
  items: ChildDto[];
  byId: Record<string, ChildDto | undefined>;
  selectedChildId: string | null;
  loadingList: boolean;
  loadingChild: boolean;
};

const initialState: ChildrenState = {
  items: [],
  byId: {},
  selectedChildId: null,
  loadingList: false,
  loadingChild: false,
};

export const childrenSlice = createSlice({
  name: 'children',
  initialState,
  reducers: {
    setSelectedChildId: (state, action: PayloadAction<string | null>) => {
      state.selectedChildId = action.payload;
    },
    clearChildren: () => initialState,
  },
  extraReducers: builder => {
    builder
      .addCase(loginThunk.fulfilled, state => {
        state.items = [];
        state.byId = {};
        state.selectedChildId = null;
        state.loadingList = false;
        state.loadingChild = false;
      })
      .addCase(logoutThunk.fulfilled, state => {
        state.items = [];
        state.byId = {};
        state.selectedChildId = null;
        state.loadingList = false;
        state.loadingChild = false;
      });

    builder
      .addCase(fetchChildrenThunk.pending, state => {
        state.loadingList = true;
      })
      .addCase(fetchChildrenThunk.fulfilled, (state, action) => {
        state.loadingList = false;
        const list = action.payload.children ?? [];
        state.items = list;
        const nextById: Record<string, ChildDto> = {};
        const validIds = new Set<string>();
        for (const c of list) {
          const id = (c as any)?._id ?? (c as any)?.id;
          if (id) {
            const sid = String(id);
            validIds.add(sid);
            nextById[sid] = c;
          }
        }
        state.byId = nextById;
        if (state.selectedChildId && !validIds.has(state.selectedChildId)) {
          state.selectedChildId = null;
        }
      })
      .addCase(fetchChildrenThunk.rejected, state => {
        state.loadingList = false;
      });

    builder
      .addCase(fetchChildByIdThunk.pending, state => {
        state.loadingChild = true;
      })
      .addCase(fetchChildByIdThunk.fulfilled, (state, action) => {
        state.loadingChild = false;
        const c = action.payload.child;
        const id = (c as any)?._id ?? (c as any)?.id;
        if (id) state.byId[String(id)] = c;
      })
      .addCase(fetchChildByIdThunk.rejected, state => {
        state.loadingChild = false;
      });

    builder
      .addCase(updateChildThunk.pending, state => {
        state.loadingChild = true;
      })
      .addCase(updateChildThunk.fulfilled, (state, action) => {
        state.loadingChild = false;
        const c = action.payload.child;
        const id = (c as any)?._id ?? (c as any)?.id;
        if (id) {
          state.byId[String(id)] = c;
          state.items = state.items.map(it => {
            const itId = (it as any)?._id ?? (it as any)?.id;
            return String(itId) === String(id) ? c : it;
          });
        }
      })
      .addCase(updateChildThunk.rejected, state => {
        state.loadingChild = false;
      });
  },
});

export const { setSelectedChildId, clearChildren } = childrenSlice.actions;
export const childrenReducer = childrenSlice.reducer;

