"use client";

interface Props {
  taskId: string;
}

export function TaskActivity({ taskId }: Props) {
  return (
    <div className="rounded-lg border p-6">
      <h3 className="text-lg font-semibold">Activity</h3>

      <p className="mt-2 text-sm text-muted-foreground">
        Task Activity Timeline coming soon.
      </p>

      <p className="mt-4 text-xs text-muted-foreground">Task ID: {taskId}</p>
    </div>
  );
}
