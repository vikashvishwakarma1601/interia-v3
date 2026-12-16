import { create } from "zustand";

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

/**
 * Client auth store stub.
 * TODO: hydrate from session cookie / API on app load.
 * TODO: persist session across refreshes.
 */
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  role: null,
  isAuthenticated: false,
  setUser: (user, role) => set({ user, role, isAuthenticated: user !== null }),
  logout: () => set({ user: null, role: null, isAuthenticated: false }),
}));
