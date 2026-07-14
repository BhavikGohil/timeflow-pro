import type { TaskTimelineItem } from "../types/task-timeline.type";

export function calculateTaskTimelineProgress(
  tasks: TaskTimelineItem[],
): number {
  if (tasks.length === 0) {
    return 0;
  }

  const totalProgress = tasks.reduce((sum, task) => sum + task.progress, 0);

  return Math.round(totalProgress / tasks.length);
}
