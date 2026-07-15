import { TaskPriority, TaskStatus } from "@prisma/client";

export interface BoardFilters {
  priorities: TaskPriority[];
  assignees: string[];
  statuses: TaskStatus[];
  showCompleted: boolean;
}

export const defaultBoardFilters: BoardFilters = {
  priorities: [],
  assignees: [],
  statuses: [],
  showCompleted: true,
};
