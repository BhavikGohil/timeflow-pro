import type { TaskPriority, TaskStatus } from "@prisma/client";

export interface TimelineFilters {
  search: string;

  projectId: string | null;

  assignedToId: string | null;

  status: TaskStatus | "ALL";

  priority: TaskPriority | "ALL";

  showMilestonesOnly: boolean;

  showCompleted: boolean;

  dateFrom: string | null;

  dateTo: string | null;
}
