import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";
import type { Task } from "../types/task.type";

interface GetTasksOptions {
  projectId: string;
}

export async function getProjectTasks({
  projectId,
}: GetTasksOptions): Promise<Task[]> {
  const response = await api.get<ApiResponse<Task[]>>(
    `/projects/${projectId}/tasks`,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}