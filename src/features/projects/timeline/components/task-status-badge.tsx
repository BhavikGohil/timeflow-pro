import type { TaskStatus } from "@prisma/client";

import { Badge } from "@/components/ui/badge";

interface TaskStatusBadgeProps {
  status: TaskStatus;
}

export function TaskStatusBadge({ status }: TaskStatusBadgeProps) {
  switch (status) {
    case "COMPLETED":
      return <Badge className="bg-green-600">Completed</Badge>;

    case "IN_PROGRESS":
      return <Badge className="bg-blue-600">In Progress</Badge>;

    case "IN_REVIEW":
      return <Badge className="bg-purple-600">In Review</Badge>;

    case "BLOCKED":
      return <Badge variant="destructive">Blocked</Badge>;

    case "CANCELLED":
      return <Badge variant="secondary">Cancelled</Badge>;

    default:
      return <Badge variant="outline">Todo</Badge>;
  }
}
