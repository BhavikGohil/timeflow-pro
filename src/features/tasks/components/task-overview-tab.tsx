"use client";

import TaskOverview from "./task-overview";

interface Props {
  projectId: string;
  taskId: string;
  userId: string;
}

export function TaskOverviewTab({ projectId, taskId, userId }: Props) {
  return <TaskOverview projectId={projectId} taskId={taskId} userId={userId} />;
}
