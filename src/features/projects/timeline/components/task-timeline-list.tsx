import type { TaskTimelineItem } from "../types/task-timeline.type";

import { TaskTimelineCard } from "./task-timeline-card";

interface TaskTimelineListProps {
  tasks: TaskTimelineItem[];
}

export function TaskTimelineList({ tasks }: TaskTimelineListProps) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
        No tasks found.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskTimelineCard key={task.id} task={task} />
      ))}
    </div>
  );
}
