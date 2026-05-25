import { configureStore } from "@reduxjs/toolkit";
import breedingReducer from "../features/breedingSlice";

export const store = configureStore({
  reducer: {
    breeding: breedingReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;