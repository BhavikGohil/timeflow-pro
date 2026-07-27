"use client";

import TaskComments from "./task-comments";

interface Props {
  taskId: string;
}

export function TaskCommentsTab({ taskId }: Props) {
  return <TaskComments taskId={taskId} />;
}
