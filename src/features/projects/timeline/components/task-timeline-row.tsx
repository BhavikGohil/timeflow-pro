import type { TaskTimelineItem } from "../types/task-timeline.type";

import { TaskTimelineCard } from "./task-timeline-card";

interface Props {
  task: TaskTimelineItem;
}

export function TaskTimelineRow({ task }: Props) {
  return (
    <div className="flex items-center gap-4 rounded-lg border p-4">
      <div className="min-w-56">
        <div className="font-medium">{task.name}</div>

        <div className="text-sm text-muted-foreground">{task.projectName}</div>
      </div>

      <div className="flex-1">
        <TaskTimelineCard task={task} />
      </div>
    </div>
  );
}
