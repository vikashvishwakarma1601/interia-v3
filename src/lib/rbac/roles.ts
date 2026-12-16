export const ROLES = ["homeowner", "designer", "admin"] as const;

export type Role = (typeof ROLES)[number];

export const GUEST_ROLE = "guest" as const;

export type AuthRole = Role | typeof GUEST_ROLE;
