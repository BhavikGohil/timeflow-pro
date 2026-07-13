import { Badge } from "@/components/ui/badge";

interface Props {
  priority: string;
}

const priorityVariant: Record<
  string,
  "default" | "secondary" | "destructive" | "outline"
> = {
  LOW: "outline",

  MEDIUM: "secondary",

  HIGH: "default",

  CRITICAL: "destructive",
};

export function DeadlinePriorityBadge({ priority }: Props) {
  return (
    <Badge variant={priorityVariant[priority] ?? "secondary"}>
      {priority.replaceAll("_", " ")}
    </Badge>
  );
}
