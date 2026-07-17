import type { BoardColumn } from "../types/project-board";

export interface ColumnMetrics {
  taskCount: number;
  estimatedHours: number;
  completedTasks: number;
  progress: number;
}

export function getColumnMetrics(column: BoardColumn): ColumnMetrics {
  const taskCount = column.tasks.length;

  const estimatedHours = column.tasks.reduce(
    (sum, task) => sum + (task.estimatedHours ?? 0),
    0,
  );

  const completedTasks = column.tasks.filter(
    (task) => task.progress === 100,
  ).length;

  return {
    taskCount,
    estimatedHours,
    completedTasks,
    progress:
      taskCount === 0 ? 0 : Math.round((completedTasks / taskCount) * 100),
  };
}
