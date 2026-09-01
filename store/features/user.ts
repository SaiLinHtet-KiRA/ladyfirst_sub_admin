import User from "@/interface/User";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const getInitialUser = (): User | null => {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

const initialState: User | null = getInitialUser();

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (_state, action: PayloadAction<User | null>) => {
      if (typeof window !== "undefined") {
        if (action.payload) {
          localStorage.setItem("user", JSON.stringify(action.payload));
        } else {
          localStorage.removeItem("user");
        }
      }

      return action.payload;
    },

    logout: () => {
      if (typeof window !== "undefined") {
        localStorage.removeItem("user");
      }

      return null;
    },
  },
});

export const { setUser, logout } = userSlice.actions;
export default userSlice.reducer;
