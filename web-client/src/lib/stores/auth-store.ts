import { AuthResponse } from "@/types/auth";
import { User } from "@/types/user";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthStore extends Omit<AuthResponse, "user"> {
  user: User | null;
  setAuth: (payload: AuthResponse) => void;
  logout: () => void;
}

const EMPTY = {
  user: null,
  token_type: "",
  access_token: "",
  expires_in: 0,
  refresh_token: "",
  refresh_expires_in: 0,
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      ...EMPTY,
      setAuth: (payload: AuthResponse) => set({ ...payload }),
      logout: () => set({ ...EMPTY }),
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        access_token: state.access_token,
        refresh_token: state.refresh_token,
      }),
    },
  ),
);
