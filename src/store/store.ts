import { configureStore } from '@reduxjs/toolkit';
import shoppingReducer from './shoppingSlice';

export function createAppStore() {
  return configureStore({
    reducer: {
      shopping: shoppingReducer,
    },
  });
}
export type AppStore = ReturnType<typeof createAppStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];