import User from "@/interface/User";
import { apiSlice } from "./apiSlice";

type loginData = {
  email: string;
  password: string;
};

export const authApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    Login: builder.mutation<User, loginData>({
      query: (body) => ({ url: "/api/auth/login/", method: "POST", body }),
      transformResponse: (baseQueryReturnValue, meta, arg) => {
        return baseQueryReturnValue;
      },
    }),
  }),
});

export const { useLoginMutation } = authApiSlice;
