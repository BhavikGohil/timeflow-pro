import { Badge } from "@/components/ui/badge";

interface Props {
  status: string;
}

const statusVariant: Record<
  string,
  "default" | "secondary" | "destructive" | "outline"
> = {
  TODO: "outline",

  IN_PROGRESS: "default",

  IN_REVIEW: "secondary",

  BLOCKED: "destructive",

  COMPLETED: "default",

  CANCELLED: "secondary",
};

export function DeadlineStatusBadge({ status }: Props) {
  return (
    <Badge variant={statusVariant[status] ?? "secondary"}>
      {status.replaceAll("_", " ")}
    </Badge>
  );
}
