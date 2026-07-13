import { ProjectStatus } from "@prisma/client";

import { Badge } from "@/components/ui/badge";

interface Props {
  status: ProjectStatus;
}

const variants: Record<
  ProjectStatus,
  "default" | "secondary" | "destructive" | "outline"
> = {
  ACTIVE: "default",

  ON_HOLD: "outline",

  COMPLETED: "secondary",

  ARCHIVED: "outline",
};

export function TimelineStatusBadge({ status }: Props) {
  return (
    <Badge variant={variants[status]}>{status.replaceAll("_", " ")}</Badge>
  );
}
