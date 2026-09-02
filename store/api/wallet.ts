import { Wallet, WalletTransaction } from "@/interface/Wallet";
import { apiSlice } from "./apiSlice";

export const walletApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    GetWallets: builder.query<Wallet[], void>({
      query: () => ({ url: "/admin/wallets/" }),
      providesTags: ["wallet"],
    }),
    GetWalletTransactions: builder.query<WalletTransaction[], { wallet?: number }>({
      query: (params) => ({
        url: "/admin/wallet/transactions/",
        params: params.wallet ? { wallet: params.wallet } : {},
      }),
      providesTags: ["wallet-transaction"],
    }),
    GetWalletTransaction: builder.query<WalletTransaction, number>({
      query: (id) => ({ url: `/admin/wallet/transactions/${id}/` }),
      providesTags: (_result, _error, id) => [{ type: "wallet-transaction", id }],
    }),
    UpdateTransactionStatus: builder.mutation<WalletTransaction, { id: number; status: string }>({
      query: ({ id, ...body }) => ({
        url: `/admin/wallet/transactions/${id}/update-status/`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["wallet-transaction", "wallet"],
    }),
  }),
});

export const {
  useGetWalletsQuery,
  useGetWalletTransactionsQuery,
  useGetWalletTransactionQuery,
  useUpdateTransactionStatusMutation,
} = walletApiSlice;
