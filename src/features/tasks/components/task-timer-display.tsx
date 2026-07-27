"use client";

import { formatDuration } from "@/features/time/lib/duration";

interface Props {
  seconds: number;
}

export function TaskTimerDisplay({ seconds }: Props) {
  return (
    <div className="font-mono text-lg font-semibold tabular-nums">
      {formatDuration(seconds)}
    </div>
  );
}
