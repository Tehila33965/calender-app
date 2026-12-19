import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
    reducer: {
        [calenderApi.reducerPath]: calenderApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(calenderApi.middleware),
});