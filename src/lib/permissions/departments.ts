export const departmentPermissions = {
  VIEW: "departments.view",

  CREATE: "departments.create",

  UPDATE: "departments.update",

  DELETE: "departments.delete",
} as const;

export type DepartmentPermission =
  (typeof departmentPermissions)[keyof typeof departmentPermissions];