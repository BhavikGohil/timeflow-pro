import { Badge } from "@/components/ui/badge";

interface Props {
  type: string;
}

export function ActivityTypeBadge({ type }: Props) {
  return <Badge variant="outline">{type.replaceAll("_", " ")}</Badge>;
}
