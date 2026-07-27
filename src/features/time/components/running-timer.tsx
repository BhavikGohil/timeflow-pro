"use client";

import { useMemo } from "react";

import { formatDuration } from "../lib/duration";
import { useRunningTimer } from "../hooks/use-running-timer";
import { useNow } from "@/hooks/use-now";

interface Props {
  userId: string;
}

export function RunningTimer({ userId }: Props) {
  const { data } = useRunningTimer(userId);

  const now = useNow();
  const elapsed = useMemo(() => {
    if (!data) return 0;

    if (data.status !== "RUNNING") {
      return data.durationSeconds;
    }

    return (
      data.durationSeconds +
      Math.floor(
        (now - new Date(data.startTime).getTime()) / 1000,
      )
    );
  }, [data, now]);

  if (!data) {
    return null;
  }

  return (
    <div className="rounded-lg border bg-background p-4 shadow-sm">
      <div className="text-xs text-muted-foreground">
        Running Timer
      </div>

      <div className="mt-1 font-semibold">
        {data.project?.name}
      </div>

      <div className="text-sm text-muted-foreground">
        {data.taskName}
      </div>

      <div className="mt-3 text-3xl font-bold tabular-nums">
        {formatDuration(elapsed)}
      </div>
    </div>
  );
}