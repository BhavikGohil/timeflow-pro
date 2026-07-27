"use client";

import { TaskActivity } from "./task-activity";

interface Props {
  taskId: string;
}

export function TaskActivityTab({ taskId }: Props) {
  return <TaskActivity taskId={taskId} />;
}
