import { DonationPayment, RelistPayment, ReturnPayment } from "@/interface/Payment";
import { apiSlice } from "./apiSlice";

export const paymentApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    GetDonationPayments: builder.query<DonationPayment[], void>({
      query: () => ({ url: "/admin/donation-payments/" }),
      providesTags: ["donation-payment"],
    }),
    GetRelistPayments: builder.query<RelistPayment[], void>({
      query: () => ({ url: "/admin/relist-payments/" }),
      providesTags: ["relist-payment"],
    }),
    GetReturnPayments: builder.query<ReturnPayment[], void>({
      query: () => ({ url: "/admin/return-payments/" }),
      providesTags: ["return-payment"],
    }),
  }),
});

export const {
  useGetDonationPaymentsQuery,
  useGetRelistPaymentsQuery,
  useGetReturnPaymentsQuery,
} = paymentApiSlice;
