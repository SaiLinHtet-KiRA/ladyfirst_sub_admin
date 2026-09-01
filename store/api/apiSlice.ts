import { fetchBaseQuery, createApi } from "@reduxjs/toolkit/query/react";

const BACKEND_URL = "https://x.ladyfirst.me/api/auth";

const baseQuery = fetchBaseQuery({
  baseUrl: BACKEND_URL,

  prepareHeaders: (headers) => {
    if (typeof window !== "undefined") {
      const user = JSON.parse(localStorage.getItem("user") || "null");

      if (user?.access) {
        headers.set("Authorization", `Bearer ${user.access}`);
      }
    }

    return headers;
  },
});

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery,
  tagTypes: ["user", "product"],
  endpoints: () => ({}),
});
