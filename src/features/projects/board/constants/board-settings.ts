import { TaskStatus } from "@prisma/client";

export const BOARD_WIP_LIMITS: Record<TaskStatus, number> = {
  TODO: 20,

  IN_PROGRESS: 5,

  IN_REVIEW: 4,

  BLOCKED: 3,

  COMPLETED: 999,

  CANCELLED: 999,
};

export const DEFAULT_BOARD_SETTINGS = {
  showCompleted: true,

  showMetrics: true,

  showWipLimits: true,

  persistGrouping: true,

  persistFilters: true,
};
