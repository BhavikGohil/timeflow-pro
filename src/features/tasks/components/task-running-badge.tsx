"use client";

import { Badge } from "@/components/ui/badge";

interface Props {
  running: boolean;
}

export function TaskRunningBadge({ running }: Props) {
  if (!running) {
    return null;
  }

  return (
    <Badge variant="default" className="gap-1">
      <span className="h-2 w-2 rounded-full rounded-full bg-green-500 animate-pulse" />
      Running
    </Badge>
  );
}
