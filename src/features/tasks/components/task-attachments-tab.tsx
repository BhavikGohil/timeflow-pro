"use client";

import TaskAttachments from "./task-attachments";

interface Props {
  taskId: string;
}

export function TaskAttachmentsTab({ taskId }: Props) {
  return <TaskAttachments taskId={taskId} />;
}
