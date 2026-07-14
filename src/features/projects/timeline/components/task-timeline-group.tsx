import type { TaskTimelineGroup } from "../lib/group-task-timeline";

import { TaskTimelineCard } from "./task-timeline-card";

interface Props {
  group: TaskTimelineGroup;
}

export function TaskTimelineGroup({ group }: Props) {
  return (
    <section className="space-y-4">
      <h3 className="text-lg font-semibold">{group.projectName}</h3>

      <div className="space-y-3">
        {group.tasks.map((task) => (
          <TaskTimelineCard key={task.id} task={task} />
        ))}
      </div>
    </section>
  );
}
