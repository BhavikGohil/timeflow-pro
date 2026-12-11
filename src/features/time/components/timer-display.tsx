"use client";

import { formatDuration } from "../lib/duration";

interface Props {
  seconds: number;
}

export function TimerDisplay({ seconds }: Props) {
  return (
    <div className="text-center">
      <div className="text-4xl font-bold">{formatDuration(seconds)}</div>
    </div>
  );
}
