import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";
import { TaskActivity } from "../types/activity";

interface GetTaskActivityOptions {
  taskId: string;
}

export async function getTaskActivity({
  taskId,
}: GetTaskActivityOptions): Promise<TaskActivity[]> {
  const response = await api.get<ApiResponse<TaskActivity[]>>(
    `/tasks/${taskId}/activity`,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
