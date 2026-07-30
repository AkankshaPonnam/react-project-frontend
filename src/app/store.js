import { configureStore } from "@reduxjs/toolkit";
import shortlistReducer from "../features/shortlistSlice";

export const store = configureStore({
  reducer: {
    shortlisted: shortlistReducer,
  },
});