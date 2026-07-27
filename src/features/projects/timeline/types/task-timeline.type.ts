import type { TaskPriority, TaskStatus } from "@prisma/client";

export interface TaskTimelineItem {
  id: string;

  projectId: string;

  projectName: string;

  name: string;

  description: string | null;

  status: TaskStatus;

  priority: TaskPriority;

  startDate: string | null;

  dueDate: string | null;

  completedAt: string | null;

  progress: number;

  assignedToId: string | null;

  assignedToName: string | null;

  isMilestone: boolean;
}

export interface TaskTimelineSummary {
  total: number;

  completed: number;

  inProgress: number;

  overdue: number;

  /**
   * Overall completion percentage (0–100)
   */
  progress: number;
}