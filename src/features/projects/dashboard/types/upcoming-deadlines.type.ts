import { TaskPriority, TaskStatus } from "@prisma/client";

export interface UpcomingDeadlineItem {
  id: string;
  title: string;
  dueDate: Date;
  priority: TaskPriority;
  status: TaskStatus;
  projectId: string;
  projectName: string;
  assigneeId: string | null;
  assigneeName: string | null;
  assigneeAvatarUrl: string | null;
  daysRemaining: number;
}

export interface UpcomingDeadlinesResponse {
  deadlines: UpcomingDeadlineItem[];
}
