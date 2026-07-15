"use client";

import { Badge } from "@/components/ui/badge";

import { TaskPriority } from "@prisma/client";

interface Props {
  priority: TaskPriority;
}

export function PriorityBadge({ priority }: Props) {
  const variant =
    priority === TaskPriority.CRITICAL
      ? "destructive"
      : priority === TaskPriority.HIGH
        ? "default"
        : priority === TaskPriority.MEDIUM
          ? "secondary"
          : "outline";

  return <Badge variant={variant}>{priority}</Badge>;
}
