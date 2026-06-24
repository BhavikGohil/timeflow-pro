import { UserRole } from "@prisma/client";

import { UnauthorizedError } from "@/lib/errors/unauthorized";

export function authorize(
  role: UserRole,
  allowedRoles: readonly UserRole[],
) {
  if (!allowedRoles.includes(role)) {
    throw new UnauthorizedError();
  }
}