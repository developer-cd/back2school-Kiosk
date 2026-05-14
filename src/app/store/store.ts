import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { kioskReducer } from './kioskSlice';
import { authReducer } from './authSlice';
import { parentSignupReducer } from './parentSignupSlice';
import { toastReducer } from './toastSlice';
import { addChildReducer } from './addChildSlice';
import { childrenReducer } from './childrenSlice';
import { scheduleReducer } from './scheduleSlice';

const rootReducer = combineReducers({
  kiosk: kioskReducer,
  auth: authReducer,
  parentSignup: parentSignupReducer,
  toasts: toastReducer,
  addChild: addChildReducer,
  children: childrenReducer,
  schedule: scheduleReducer,
});

const persistConfig = {
  key: 'kiosk_root',
  storage,
  whitelist: ['kiosk', 'auth', 'parentSignup', 'addChild', 'children', 'schedule'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          'persist/PERSIST',
          'persist/REHYDRATE',
          'persist/PAUSE',
          'persist/FLUSH',
          'persist/PURGE',
          'persist/REGISTER',
        ],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

