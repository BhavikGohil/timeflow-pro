import { ReactNode } from "react";
import { UserRole } from "@prisma/client";

import { can } from "@/lib/auth/rbac";

interface PermissionGuardProps {
  role: UserRole;
  allowedRoles: readonly UserRole[];
  children: ReactNode;
}

export function PermissionGuard({
  role,
  allowedRoles,
  children,
}: PermissionGuardProps) {
  if (!can(role, allowedRoles)) {
    return null;
  }

  return <>{children}</>;
}