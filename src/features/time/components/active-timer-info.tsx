"use client";

import { formatDuration } from "../lib/duration";
import { TimerStatusBadge } from "./timer-status-badge";

interface Props {
  elapsedSeconds: number;
  projectName: string;
  taskName?: string | null;
}

export function ActiveTimerInfo({
  elapsedSeconds,
  projectName,
  taskName,
}: Props) {
  return (
    <div className="space-y-3 text-center">
      <div className="text-4xl font-bold">
        {formatDuration(elapsedSeconds)}
      </div>

      <div className="space-y-1">
        <p className="font-medium">{projectName}</p>

        {taskName && (
          <p className="text-sm text-muted-foreground">
            {taskName}
          </p>
        )}
      </div>

      <TimerStatusBadge running />
    </div>
  );
}