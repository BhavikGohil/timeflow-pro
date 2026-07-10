import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

import type { TaskActivityListResponse } from "../types/task-activity.type";

export async function getTaskActivities(
  projectId: string,
  taskId: string,
): Promise<TaskActivityListResponse> {
  const response = await api.get<ApiResponse<TaskActivityListResponse>>(
    `/projects/${projectId}/tasks/${taskId}/activities`,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
