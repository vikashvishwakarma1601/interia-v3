import type { Role } from "@/lib/rbac/roles";

export const PERMISSIONS = [
  "homeowner:dashboard:read",
  "homeowner:requirements:write",
  "designer:profile:write",
  "designer:onboarding:complete",
  "admin:users:manage",
] as const;

export type Permission = (typeof PERMISSIONS)[number];

const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
  homeowner: ["homeowner:dashboard:read", "homeowner:requirements:write"],
  designer: ["designer:profile:write", "designer:onboarding:complete"],
  admin: [
    "homeowner:dashboard:read",
    "homeowner:requirements:write",
    "designer:profile:write",
    "designer:onboarding:complete",
    "admin:users:manage",
  ],
};

export function getPermissionsForRole(role: Role): readonly Permission[] {
  return ROLE_PERMISSIONS[role];
}
