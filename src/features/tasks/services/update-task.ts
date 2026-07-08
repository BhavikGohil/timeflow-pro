import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";
import { TaskFormData } from "../schemas/task-schema";
import { Task } from "../types/task.type";

interface Props {
  projectId: string;
  taskId: string;
  data: TaskFormData;
}

export async function updateTask({ projectId, taskId, data }: Props) {
  const response = await api.patch<ApiResponse<Task>>(
    `/projects/${projectId}/tasks/${taskId}`,
    data,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
