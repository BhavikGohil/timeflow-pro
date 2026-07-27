"use client";

import { Badge } from "@/components/ui/badge";

interface Props {
  status: "RUNNING" | "PAUSED" | "COMPLETED";
}

export function TimerStatusBadge({ status }: Props) {
  switch (status) {
    case "RUNNING":
      return <Badge variant="default">● Running</Badge>;

    case "PAUSED":
      return <Badge variant="secondary">⏸ Paused</Badge>;

    case "COMPLETED":
      return <Badge variant="outline">✓ Completed</Badge>;

    default:
      return null;
  }
}
