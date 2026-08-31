import { fetchBaseQuery, createApi } from "@reduxjs/toolkit/query/react";

const BACKEND_URL = "https://x.ladyfirst.me";

const baseQuery = fetchBaseQuery({
  baseUrl: BACKEND_URL,
});

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery,
  tagTypes: ["user", "product"],
  endpoints: () => ({}),
});
