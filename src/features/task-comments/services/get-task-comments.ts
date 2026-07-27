import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";
import { TaskComment } from "../types/comment.type";

// import type { TaskComment } from "../types/task-comment.type";

export async function getTaskComments(taskId: string) {
  const response = await api.get<ApiResponse<TaskComment[]>>(
    `/tasks/${taskId}/comments`,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
