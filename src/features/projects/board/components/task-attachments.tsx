"use client";

import type { BoardTask } from "../types/project-board";

interface TaskAttachmentsProps {
  task: BoardTask;
}

export function TaskAttachments({ task }: TaskAttachmentsProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold">Attachments</h3>

        <p className="mt-1 text-sm text-muted-foreground">
          Files attached to this task.
        </p>
      </div>

      <div className="rounded-lg border p-4">
        <p className="text-sm text-muted-foreground">
          No attachments available.
        </p>
      </div>
    </div>
  );
}
