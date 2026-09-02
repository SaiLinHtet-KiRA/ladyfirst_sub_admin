import { Coupon, CouponUsage } from "@/interface/Coupon";
import { apiSlice } from "./apiSlice";

export const couponApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    GetCoupons: builder.query<Coupon[], void>({
      query: () => ({ url: "/admin/coupons/" }),
      providesTags: ["coupon"],
    }),
    GetCouponUsages: builder.query<CouponUsage[], void>({
      query: () => ({ url: "/admin/coupon-usages/" }),
      providesTags: ["coupon-usage"],
    }),
  }),
});

export const { useGetCouponsQuery, useGetCouponUsagesQuery } = couponApiSlice;
