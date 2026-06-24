import { UserRole } from "@prisma/client";

export function hasAccess(
  role: UserRole,
  allowedRoles?: UserRole[],
) {
  if (!allowedRoles) {
    return true;
  }

  return allowedRoles.includes(role);
}