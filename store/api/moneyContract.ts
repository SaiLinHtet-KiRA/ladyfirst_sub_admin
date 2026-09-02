import { MoneyContractPayment } from "@/interface/MoneyContract";
import { apiSlice } from "./apiSlice";

export const moneyContractApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    GetMoneyContractPayments: builder.query<MoneyContractPayment[], void>({
      query: () => ({ url: "/admin/money-contract/payments/" }),
      providesTags: ["money-contract"],
    }),
    GetMoneyContractPayment: builder.query<MoneyContractPayment, number>({
      query: (id) => ({ url: `/admin/money-contract/payments/${id}/` }),
      providesTags: (_result, _error, id) => [{ type: "money-contract", id }],
    }),
    ApproveMoneyContractPayment: builder.mutation<MoneyContractPayment, number>({
      query: (id) => ({
        url: `/admin/money-contract/payments/${id}/approve/`,
        method: "POST",
      }),
      invalidatesTags: ["money-contract"],
    }),
    RejectCreditMoneyContractPayment: builder.mutation<MoneyContractPayment, number>({
      query: (id) => ({
        url: `/admin/money-contract/payments/${id}/reject-credit/`,
        method: "POST",
      }),
      invalidatesTags: ["money-contract"],
    }),
    RejectInvalidMoneyContractPayment: builder.mutation<MoneyContractPayment, number>({
      query: (id) => ({
        url: `/admin/money-contract/payments/${id}/reject-invalid/`,
        method: "POST",
      }),
      invalidatesTags: ["money-contract"],
    }),
  }),
});

export const {
  useGetMoneyContractPaymentsQuery,
  useGetMoneyContractPaymentQuery,
  useApproveMoneyContractPaymentMutation,
  useRejectCreditMoneyContractPaymentMutation,
  useRejectInvalidMoneyContractPaymentMutation,
} = moneyContractApiSlice;
