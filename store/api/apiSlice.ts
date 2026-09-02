import { fetchBaseQuery, createApi } from "@reduxjs/toolkit/query/react";

const BACKEND_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://x.ladyfirst.me/api/auth";

const baseQuery = fetchBaseQuery({
  baseUrl: BACKEND_URL,

  prepareHeaders: (headers) => {
    if (typeof window !== "undefined") {
      const user = JSON.parse(localStorage.getItem("user") || "null");

      if (user?.access) {
        headers.set("Authorization", `Bearer ${user.access}`);
      }
    }

    headers.set("Accept", "application/json");
    return headers;
  },
});

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery,
  tagTypes: [
    "user",
    "product",
    "order",
    "wallet",
    "wallet-transaction",
    "coupon",
    "coupon-usage",
    "donation-payment",
    "relist-payment",
    "return-payment",
    "sendus-package",
    "sendus-session",
    "pickup-schedule",
    "money-contract",
  ],
  endpoints: () => ({}),
});
