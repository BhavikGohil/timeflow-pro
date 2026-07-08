import { Badge } from "@/components/ui/badge";

import type { TaskStatus } from "../types/task.type";

interface Props {
  status: TaskStatus;
}

const variants: Record<
  TaskStatus,
  "default" | "secondary" | "destructive" | "outline"
> = {
  TODO: "outline",
  IN_PROGRESS: "default",
  IN_REVIEW: "secondary",
  BLOCKED: "destructive",
  COMPLETED: "default",
  CANCELLED: "secondary",
};

const labels: Record<TaskStatus, string> = {
  TODO: "To Do",
  IN_PROGRESS: "In Progress",
  IN_REVIEW: "In Review",
  BLOCKED: "Blocked",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

export function TaskStatusBadge({ status }: Props) {
  return <Badge variant={variants[status]}>{labels[status]}</Badge>;
}
