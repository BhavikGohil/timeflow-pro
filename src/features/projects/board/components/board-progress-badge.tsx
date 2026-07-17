"use client";

import { Badge } from "@/components/ui/badge";

interface Props {
  progress: number;
}

export function BoardProgressBadge({ progress }: Props) {
  const variant =
    progress >= 100 ? "default" : progress >= 70 ? "secondary" : "outline";

  return <Badge variant={variant}>{progress}% Complete</Badge>;
}
