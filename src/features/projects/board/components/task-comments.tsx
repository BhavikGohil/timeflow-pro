"use client";

import type { BoardTask } from "../types/project-board";

interface TaskCommentsProps {
  task: BoardTask;
}

export function TaskComments({ task }: TaskCommentsProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold">Comments</h3>

        <p className="mt-1 text-sm text-muted-foreground">
          Discuss this task with your team.
        </p>
      </div>

      <div className="rounded-lg border p-4">
        <p className="text-sm text-muted-foreground">No comments yet.</p>
      </div>
    </div>
  );
}
