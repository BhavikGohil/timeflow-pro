"use client";

import type { BoardTask } from "../types/project-board";

import { PriorityBadge } from "./priority-badge";
import { TaskProgress } from "./task-progress";

interface TaskDetailHeaderProps {
  task: BoardTask;
}

export function TaskDetailHeader({ task }: TaskDetailHeaderProps) {
  return (
    <div className="space-y-4 border-b pb-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">{task.name}</h2>

          {task.description && (
            <p className="mt-2 text-sm text-muted-foreground">
              {task.description}
            </p>
          )}
        </div>

        <PriorityBadge priority={task.priority} />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium">Progress</span>

          <span className="text-muted-foreground">{task.progress}%</span>
        </div>

        <TaskProgress progress={task.progress} />
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-muted-foreground">Assignee</p>

          <p className="font-medium">
            {task.assignee
              ? `${task.assignee.firstName} ${task.assignee.lastName}`
              : "Unassigned"}
          </p>
        </div>

        <div>
          <p className="text-muted-foreground">Due Date</p>

          <p className="font-medium">
            {task.dueDate
              ? new Date(task.dueDate).toLocaleDateString()
              : "No due date"}
          </p>
        </div>
      </div>
    </div>
  );
}
