"use client";

import { useAuthStore } from "@/store/AuthStore";

/**
 * Reads auth state from the Zustand store.
 * TODO: sync with server session / JWT on mount.
 */
export function useAuth() {
  const user = useAuthStore((state) => state.user);
  const role = useAuthStore((state) => state.role);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const setUser = useAuthStore((state) => state.setUser);
  const logout = useAuthStore((state) => state.logout);

  return { user, role, isAuthenticated, setUser, logout };
}
