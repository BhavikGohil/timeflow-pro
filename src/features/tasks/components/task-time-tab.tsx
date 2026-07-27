"use client";

import type { Task } from "../types/task.type";

import { TaskTimer } from "./task-timer";

interface Props {
  task: Task;
}

export function TaskTimeTab({ task }: Props) {
  return (
    <div className="space-y-6">
      <TaskTimer
        taskId={task.id}
        projectId={task.project?.id ?? ""}
        userId={task.assignedTo?.id ?? ""}
      />
    </div>
  );
}
