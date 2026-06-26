export const DepartmentSortFields = [
  "name",
  "code",
  "createdAt",
  "updatedAt",
] as const;

export type DepartmentSortField =
  (typeof DepartmentSortFields)[number];