"use client";

import { Badge } from "@/components/ui/badge";

interface ProjectHealthBadgeProps {
  label: "Excellent" | "Good" | "At Risk" | "Critical";
}

export function ProjectHealthBadge({ label }: ProjectHealthBadgeProps) {
  const variant =
    label === "Excellent"
      ? "default"
      : label === "Good"
        ? "secondary"
        : label === "At Risk"
          ? "outline"
          : "destructive";

  return <Badge variant={variant}>{label}</Badge>;
}
