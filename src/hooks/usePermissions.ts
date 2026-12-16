"use client";

import { canAccessRoute, hasPermission } from "@/lib/rbac/guards";
import type { Permission } from "@/lib/rbac/permissions";
import type { Role } from "@/lib/rbac/roles";

import { useAuth } from "@/hooks/useAuth";

/**
 * Wraps RBAC guard helpers with the current user's role.
 */
export function usePermissions() {
  const { role } = useAuth();
  const currentRole = (role ?? "guest") as Role | "guest";

  return {
    hasPermission: (permission: Permission) =>
      hasPermission(currentRole, permission),
    canAccessRoute: (pathname: string) => canAccessRoute(currentRole, pathname),
  };
}
