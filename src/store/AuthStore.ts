import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { Role } from "@/lib/rbac/roles";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
}

export interface AuthState {
  user: AuthUser | null;
  role: Role | null;
  isAuthenticated: boolean;
  setUser: (user: AuthUser | null, role: Role | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      role: null,
      isAuthenticated: false,
      setUser: (user, role) =>
        set({ user, role, isAuthenticated: user !== null }),
      logout: () => set({ user: null, role: null, isAuthenticated: false }),
    }),
    {
      name: "interia-auth",
      skipHydration: true,
      partialize: (state) => ({
        user: state.user,
        role: state.role,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
