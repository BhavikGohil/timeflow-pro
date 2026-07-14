import type {
  TaskTimelineItem,
  TaskTimelineSummary,
} from "../types/task-timeline.type";

import { calculateTaskTimelineProgress } from "./calculate-task-timeline-progress";
import { getCompletedTasks } from "./get-completed-tasks";
import { getOverdueTasks } from "./get-overdue-tasks";

export function buildTaskTimelineSummary(
  tasks: TaskTimelineItem[],
): TaskTimelineSummary {
  const completed = getCompletedTasks(tasks).length;

  const overdue = getOverdueTasks(tasks).length;

  const inProgress = tasks.filter(
    (task) => task.status === "IN_PROGRESS",
  ).length;

  return {
    total: tasks.length,

    completed,

    inProgress,

    overdue,

    progress: calculateTaskTimelineProgress(tasks),
  };
}
