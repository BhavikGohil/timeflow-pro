import type { TaskTimelineItem } from "../types/task-timeline.type";

export function getCompletedTasks(
  tasks: TaskTimelineItem[],
): TaskTimelineItem[] {
  return tasks.filter((task) => task.status === "COMPLETED");
}
