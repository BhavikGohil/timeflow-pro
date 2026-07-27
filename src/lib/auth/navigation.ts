import { UserRole } from "@prisma/client";

export function hasAccess(
  role: UserRole | null,
  allowedRoles: UserRole[],
) {
  if (!role) {
    return false;
  }

  return allowedRoles.includes(role);
}