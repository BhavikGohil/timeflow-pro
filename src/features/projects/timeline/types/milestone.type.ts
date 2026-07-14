import type { TaskPriority, TaskStatus } from "@prisma/client";

export interface Milestone {
  id: string;
  projectId: string;
  title: string;
  description: string | null;
  dueDate: string | null;
  completedAt: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  progress: number;
  milestoneOrder: number | null;
}

export interface MilestoneSummary {
  total: number;
  completed: number;
  pending: number;
  overdue: number;
  progress: number;
}
