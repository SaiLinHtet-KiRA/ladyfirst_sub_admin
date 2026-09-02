import { SendUsPackage, SendUsSession, PickupSchedule } from "@/interface/SendToUs";
import { apiSlice } from "./apiSlice";

export const sendToUsApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    GetSendUsPackages: builder.query<SendUsPackage[], void>({
      query: () => ({ url: "/admin/sendus/packages/" }),
      providesTags: ["sendus-package"],
    }),
    GetSendUsSessions: builder.query<SendUsSession[], void>({
      query: () => ({ url: "/admin/sendus/sessions/" }),
      providesTags: ["sendus-session"],
    }),
    GetSendUsSession: builder.query<SendUsSession, number>({
      query: (id) => ({ url: `/admin/sendus/sessions/${id}/` }),
      providesTags: (_result, _error, id) => [{ type: "sendus-session", id }],
    }),
    AssignPickupCourier: builder.mutation<SendUsSession, { id: number; courier_id?: number }>({
      query: ({ id, ...body }) => ({
        url: `/admin/sendus/sessions/${id}/assign-pickup-courier/`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["sendus-session"],
    }),
    GetPickupSchedules: builder.query<PickupSchedule[], void>({
      query: () => ({ url: "/admin/pickup-schedules/" }),
      providesTags: ["pickup-schedule"],
    }),
  }),
});

export const {
  useGetSendUsPackagesQuery,
  useGetSendUsSessionsQuery,
  useGetSendUsSessionQuery,
  useAssignPickupCourierMutation,
  useGetPickupSchedulesQuery,
} = sendToUsApiSlice;
