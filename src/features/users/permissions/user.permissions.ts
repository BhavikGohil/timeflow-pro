import { UserRole } from "@prisma/client";

import { can } from "@/lib/auth/rbac";
import { permissions } from "@/lib/auth/permissions";

export const canViewUsers = (role: UserRole) =>
  can(role, permissions.users.view);

export const canCreateUsers = (role: UserRole) =>
  can(role, permissions.users.create);

export const canEditUsers = (role: UserRole) =>
  can(role, permissions.users.update);

export const canDeleteUsers = (role: UserRole) =>
  can(role, permissions.users.delete);

export const canExportUsers = (role: UserRole) =>
  can(role, permissions.users.export);

export const canViewUserActivity = (role: UserRole) =>
  can(role, permissions.users.activity);

export const canViewUserAudit = (role: UserRole) =>
  can(role, permissions.users.audit);