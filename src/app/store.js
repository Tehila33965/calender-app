import { configureStore } from "@reduxjs/toolkit";
import { calenderApi } from "./eventsApi";

export const store = configureStore({
    reducer: {
        [calenderApi.reducerPath]: calenderApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(calenderApi.middleware),
});