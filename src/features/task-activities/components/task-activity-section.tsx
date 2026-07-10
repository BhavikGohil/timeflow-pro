"use client";

import { TaskActivityCard } from "./task-activity-card";
import { useTaskActivities } from "../hooks/use-task-activities";

interface Props {
  projectId: string;
  taskId: string;
}

export function TaskActivitySection({ projectId, taskId }: Props) {
  const { data, isLoading, isError } = useTaskActivities({
    projectId,
    taskId,
  });

  if (isLoading) {
    return <p className="text-sm text-muted-foreground">Loading activity...</p>;
  }

  if (isError) {
    return <p className="text-sm text-destructive">Failed to load activity.</p>;
  }

  return <TaskActivityCard activities={data?.activities ?? []} />;
}
