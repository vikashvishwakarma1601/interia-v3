import { getPermissionsForRole } from "@/lib/rbac/permissions";
import type { Permission } from "@/lib/rbac/permissions";
import type { AuthRole, Role } from "@/lib/rbac/roles";

const ROUTE_ACCESS: Record<string, readonly Role[]> = {
  "/homeowner": ["homeowner", "admin"],
  "/designer/onboarding": ["designer", "admin"],
};

function matchesRoutePrefix(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

/**
 * Returns true when the role holds the given permission.
 */
export function hasPermission(role: AuthRole, permission: Permission): boolean {
  if (role === "guest") {
    return false;
  }

  return getPermissionsForRole(role).includes(permission);
}

/**
 * Returns true when the role may access the given pathname.
 * TODO: expand route map as protected areas grow.
 */
export function canAccessRoute(role: AuthRole, pathname: string): boolean {
  if (role === "guest") {
    return !Object.keys(ROUTE_ACCESS).some((prefix) =>
      matchesRoutePrefix(pathname, prefix),
    );
  }

  for (const [prefix, allowedRoles] of Object.entries(ROUTE_ACCESS)) {
    if (matchesRoutePrefix(pathname, prefix)) {
      return allowedRoles.includes(role);
    }
  }

  return true;
}

/**
 * Higher-order guard stub for future server/client usage.
 */
export function withRole<T extends Role>(
  role: AuthRole,
  allowed: readonly T[],
): role is T {
  return role !== "guest" && allowed.includes(role as T);
}
