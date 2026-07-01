import { ProjectStatus } from "@prisma/client";

export const DEFAULT_PROJECT_PAGE = 1;

export const DEFAULT_PROJECT_LIMIT = 10;

export const PROJECT_PAGE_SIZES = [10, 20, 50, 100];

export const PROJECT_SORT_FIELDS = [
  "projectCode",
  "name",
  "status",
  "budget",
  "estimatedHours",
  "createdAt",
] as const;

export const PROJECT_STATUS_OPTIONS = [
  {
    label: "Active",
    value: ProjectStatus.ACTIVE,
  },
  {
    label: "On Hold",
    value: ProjectStatus.ON_HOLD,
  },
  {
    label: "Completed",
    value: ProjectStatus.COMPLETED,
  },
  {
    label: "Archived",
    value: ProjectStatus.ARCHIVED,
  },
];