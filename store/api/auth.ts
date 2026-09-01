import User from "@/interface/User";
import { apiSlice } from "./apiSlice";

type loginData = {
  email: string;
  password: string;
};

export const authApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    Login: builder.mutation<User, loginData>({
      query: (body) => ({ url: "/login/", method: "POST", body }),
      transformResponse: (baseQueryReturnValue: unknown, _meta, _arg) => {
        const data = baseQueryReturnValue as User;
        window.localStorage.setItem("user", JSON.stringify(data));
        document.cookie = `auth_token=${data.access}; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;
        return data;
      },
    }),
  }),
});

export const { useLoginMutation } = authApiSlice;
