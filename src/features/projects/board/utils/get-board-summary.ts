import { TaskStatus } from "@prisma/client";

import type {
  BoardColumn,
  BoardTask,
  ProjectBoardResponse,
} from "../types/project-board";

export interface BoardSummary {
  totalTasks: number;
  completedTasks: number;

  estimatedHours: number;
  actualHours: number;

  overdueTasks: number;

  progress: number;
}

export function getBoardSummary(board: ProjectBoardResponse): BoardSummary {
  const tasks: BoardTask[] = board.data.columns.flatMap(
    (column: BoardColumn) => column.tasks,
  );

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task: BoardTask) => task.status === TaskStatus.COMPLETED,
  ).length;

  const estimatedHours = tasks.reduce(
    (sum: number, task: BoardTask) => sum + (task.estimatedHours ?? 0),
    0,
  );

  const actualHours = tasks.reduce(
    (sum: number, task: BoardTask) => sum + (task.actualHours ?? 0),
    0,
  );

  const overdueTasks = tasks.filter((task: BoardTask) => {
    if (!task.dueDate) {
      return false;
    }

    return (
      new Date(task.dueDate) < new Date() &&
      task.status !== TaskStatus.COMPLETED
    );
  }).length;

  return {
    totalTasks,
    completedTasks,
    estimatedHours,
    actualHours,
    overdueTasks,
    progress:
      totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100),
  };
}
