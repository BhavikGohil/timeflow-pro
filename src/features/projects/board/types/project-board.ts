import type { TaskPriority, TaskStatus } from "@prisma/client";

export interface BoardTask {
  id: string;

  name: string;

  description: string | null;

  status: TaskStatus;

  priority: TaskPriority;

  progress: number;

  dueDate: string | null;

  displayOrder: number;

  isMilestone: boolean;

  estimatedHours: number | null;

  actualHours: number | null;

  assignee: {
    id: string;
    firstName: string;
    lastName: string;
    avatarUrl: string | null;
  } | null;
}

export interface BoardColumn {
  id: TaskStatus;

  title: string;

  tasks: BoardTask[];
}

export const BOARD_COLUMNS: Record<TaskStatus, string> = {
  TODO: "To Do",

  IN_PROGRESS: "In Progress",

  IN_REVIEW: "Review",

  BLOCKED: "Blocked",

  COMPLETED: "Completed",

  CANCELLED: "Cancelled",
};


export interface ProjectBoardData {
  projectId: string;
  columns: BoardColumn[];
}

export interface ProjectBoardResponse {
  success: boolean;
  message: string;
  data: ProjectBoardData;
}