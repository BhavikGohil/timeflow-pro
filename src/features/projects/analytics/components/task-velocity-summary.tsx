"use client";

import { useProjectAnalytics } from "../hooks/use-project-analytics";

export function TaskVelocitySummary() {
  const { data } = useProjectAnalytics();

  if (!data?.velocity?.length) {
    return null;
  }

  const average = Math.round(
    data.velocity.reduce((sum, item) => sum + item.completedTasks, 0) /
      data.velocity.length,
  );

  return (
    <p className="text-sm text-muted-foreground">
      Average {average} completed tasks per week.
    </p>
  );
}
