import { Badge } from "@/components/ui/badge";

import type { TaskPriority } from "../types/task.type";

interface Props {
  priority: TaskPriority;
}

const variants: Record<
  TaskPriority,
  "default" | "secondary" | "destructive" | "outline"
> = {
  LOW: "secondary",
  MEDIUM: "outline",
  HIGH: "default",
  CRITICAL: "destructive",
};

export function TaskPriorityBadge({ priority }: Props) {
  return (
    <Badge variant={variants[priority]}>{priority.replace("_", " ")}</Badge>
  );
}
