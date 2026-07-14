import type { TaskTimelineItem } from "../types/task-timeline.type";

export function getPendingTasks(tasks: TaskTimelineItem[]): TaskTimelineItem[] {
  return tasks.filter(
    (task) => task.status !== "COMPLETED" && task.status !== "CANCELLED",
  );
}
