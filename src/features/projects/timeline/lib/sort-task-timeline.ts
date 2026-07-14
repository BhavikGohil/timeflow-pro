import type { TaskTimelineItem } from "../types/task-timeline.type";

export function sortTaskTimeline(
  tasks: TaskTimelineItem[],
): TaskTimelineItem[] {
  return [...tasks].sort((a, b) => {
    if (!a.startDate) {
      return 1;
    }

    if (!b.startDate) {
      return -1;
    }

    return a.startDate.localeCompare(b.startDate);
  });
}
