"use client";

import { useActiveTimer } from "../hooks/use-active-timer";
import { formatDuration } from "../lib/duration";

export function ActiveTimer() {
  const { data, isLoading } = useActiveTimer();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (!data) {
    return (
      <p className="text-muted-foreground">
        No active timer
      </p>
    );
  }

  return (
    <div className="space-y-2">
      <div className="text-3xl font-bold">
        {formatDuration(data.durationSeconds ?? 0)}
      </div>

      <div className="text-sm text-muted-foreground">
        {data.projectName}
      </div>

      <div className="font-medium">
        {data.taskName ?? "-"}
      </div>
    </div>
  );
}