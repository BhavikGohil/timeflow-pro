import type { TaskTimelineItem } from "../types/task-timeline.type";

export interface TaskTimelineGroup {
  projectId: string;

  projectName: string;

  tasks: TaskTimelineItem[];
}

export function groupTaskTimeline(
  tasks: TaskTimelineItem[],
): TaskTimelineGroup[] {
  const map = new Map<string, TaskTimelineGroup>();

  for (const task of tasks) {
    const group = map.get(task.projectId);

    if (group) {
      group.tasks.push(task);
    } else {
      map.set(task.projectId, {
        projectId: task.projectId,
        projectName: task.projectName,
        tasks: [task],
      });
    }
  }

  return [...map.values()];
}
