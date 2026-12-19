import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_KEY = "TehilaKirshtein";

export const calenderApi = createApi({
    reducerPath: "calenderApi",
    tagTypes: ["Events"],
    baseQuery: fetchBaseQuery({
        baseUrl: "https://adi-teacher-api.onrender.com",
        prepareHeaders: (headers) => {
            headers.set("x-api-key", API_KEY);
            return headers;
        }
    }),
    endpoints: (builder) => ({
        getEvents: builder.query({
            query: () => "/events",
            providesTags: ["Events"]
        }),
        addEvent: builder.mutation({
            query: (event) => ({
                url: "/events",
                method: "POST",
                body: event
            }),
            invalidatesTags: ["Events"]
        })
    })
});

export const { useGetEventsQuery, useAddEventMutation } = calenderApi;