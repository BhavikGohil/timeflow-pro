export const ROLES = {
  ADMIN: "ADMIN",
  PROJECT_MANAGER: "PROJECT_MANAGER",
  EMPLOYEE: "EMPLOYEE",
} as const;

export type Role =
  (typeof ROLES)[keyof typeof ROLES];

export function canCreateUser(
  role: Role,
) {
  return role === ROLES.ADMIN;
}

export function canEditUser(role: Role) {
  return (
    role === ROLES.ADMIN ||
    role === ROLES.PROJECT_MANAGER
  );
}

export function canDeleteUser(
  role: Role,
) {
  return role === ROLES.ADMIN;
}

export function canAssignRole(
  role: Role,
) {
  return role === ROLES.ADMIN;
}

export function canAssignDepartment(
  role: Role,
) {
  return role === ROLES.ADMIN;
}