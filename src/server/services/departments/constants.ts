export const DEPARTMENT_ACTIVITY = {
  CREATED: "DEPARTMENT_CREATED",

  UPDATED: "DEPARTMENT_UPDATED",

  DELETED: "DEPARTMENT_DELETED",
} as const;

export const DEPARTMENT_ERRORS = {
  NAME_EXISTS: "Department name already exists.",

  CODE_EXISTS: "Department code already exists.",

  NOT_FOUND: "Department not found.",
} as const;