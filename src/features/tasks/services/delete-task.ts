import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";
import { Task } from "../types/task.type";

interface Props {
  projectId: string;
  taskId: string;
}

export async function deleteTask({ projectId, taskId }: Props) {
  const response = await api.delete<ApiResponse<Task>>(
    `/projects/${projectId}/tasks/${taskId}`,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
