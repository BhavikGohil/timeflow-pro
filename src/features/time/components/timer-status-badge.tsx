"use client";

import { Badge } from "@/components/ui/badge";

interface Props {
  running: boolean;
}

export function TimerStatusBadge({ running }: Props) {
  return (
    <Badge variant={running ? "default" : "secondary"}>
      {running ? "Running" : "Stopped"}
    </Badge>
  );
}
