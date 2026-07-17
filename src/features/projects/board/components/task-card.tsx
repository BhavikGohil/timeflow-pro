"use client";

import type { BoardTask } from "../types/project-board";

import { PriorityBadge } from "./priority-badge";
import { TaskAssignees } from "./task-assignees";
import { TaskProgress } from "./task-progress";

interface TaskCardProps {
  task: BoardTask;
  onClick?: (task: BoardTask) => void;
}

export function TaskCard({ task, onClick }: TaskCardProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onClick?.(task)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.(task);
        }
      }}
      className="
        cursor-pointer
        rounded-lg
        border
        bg-background
        p-4
        shadow-sm
        transition
        hover:shadow-md
        focus:outline-none
        focus:ring-2
        focus:ring-primary
      "
    >
      <h4 className="font-medium">{task.name}</h4>

      {task.description && (
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
          {task.description}
        </p>
      )}

      <div className="mt-4 flex items-center justify-between">
        <PriorityBadge priority={task.priority} />

        <TaskAssignees assignee={task.assignee} />
      </div>

      {task.dueDate && (
        <div className="mt-3 text-xs text-muted-foreground">
          Due {new Date(task.dueDate).toLocaleDateString()}
        </div>
      )}

      {task.progress > 0 && (
        <div className="mt-3">
          <TaskProgress progress={task.progress} />
        </div>
      )}
    </div>
  );
}
