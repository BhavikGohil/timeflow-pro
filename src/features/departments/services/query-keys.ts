import type { GetDepartmentsParams } from "../types/department";

export const departmentKeys = {
  all: ["departments"] as const,

  lists: () => [...departmentKeys.all, "list"] as const,

  list: (params?: GetDepartmentsParams) =>
    [...departmentKeys.lists(), params] as const,

  details: () => [...departmentKeys.all, "detail"] as const,

  detail: (id: string) =>
    [...departmentKeys.details(), id] as const,
};