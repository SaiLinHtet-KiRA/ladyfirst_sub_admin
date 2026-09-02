import { Order } from "@/interface/Order";
import { apiSlice } from "./apiSlice";

export const orderApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    GetOrders: builder.query<Order[], void>({
      query: () => ({ url: "/admin/orders/" }),
      providesTags: ["order"],
    }),
    GetOrder: builder.query<Order, number>({
      query: (id) => ({ url: `/admin/orders/${id}/` }),
      providesTags: (_result, _error, id) => [{ type: "order", id }],
    }),
    UpdateOrderStatus: builder.mutation<Order, { id: number; status: string }>({
      query: ({ id, ...body }) => ({
        url: `/admin/orders/${id}/update-status/`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["order"],
    }),
    AssignCourier: builder.mutation<Order, { id: number; courier_id?: number }>({
      query: ({ id, ...body }) => ({
        url: `/admin/orders/${id}/assign-courier/`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["order"],
    }),
  }),
});

export const {
  useGetOrdersQuery,
  useGetOrderQuery,
  useUpdateOrderStatusMutation,
  useAssignCourierMutation,
} = orderApiSlice;
