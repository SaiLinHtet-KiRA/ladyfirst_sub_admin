import { UserProfile } from "@/interface/UserProfile";
import { apiSlice } from "./apiSlice";

export const userApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    GetUsers: builder.query<UserProfile[], void>({
      query: () => ({ url: "/users/" }),
      providesTags: ["user"],
    }),
    GetUser: builder.query<UserProfile, number>({
      query: (id) => ({ url: `/users/${id}/` }),
      providesTags: (_result, _error, id) => [{ type: "user", id }],
    }),
  }),
});

export const { useGetUsersQuery, useGetUserQuery } = userApiSlice;
