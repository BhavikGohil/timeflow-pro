import type { TaskTimelineItem } from "../types/task-timeline.type";

export function getOverdueTasks(tasks: TaskTimelineItem[]): TaskTimelineItem[] {
  const today = new Date();

  return tasks.filter((task) => {
    if (!task.dueDate) {
      return false;
    }

    if (task.status === "COMPLETED") {
      return false;
    }

    return new Date(task.dueDate) < today;
  });
}
