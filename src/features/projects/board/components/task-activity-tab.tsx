"use client";

import type { BoardTask } from "../types/project-board";

import { useTaskActivity } from "../hooks/use-task-activity";

interface Props {
  task: BoardTask;
  projectId: string;
}

export function TaskActivityTab({ task, projectId }: Props) {
  const { data = [], isLoading } = useTaskActivity(projectId, task.id);

  if (isLoading) {
    return (
      <div className="text-sm text-muted-foreground">Loading activity...</div>
    );
  }

  if (!data.length) {
    return (
      <div className="rounded-lg border p-4 text-sm text-muted-foreground">
        No activity available.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {data.map((item) => (
        <div key={item.id} className="rounded-lg border p-4">
          <p className="text-sm">{item.description}</p>

          <p className="mt-2 text-xs text-muted-foreground">
            {item.user.firstName} {item.user.lastName}
            {" • "}
            {new Date(item.createdAt).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}
