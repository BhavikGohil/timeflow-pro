import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

import type { TaskChecklist } from "../types/task-checklist.type";

export async function getTaskChecklists(taskId: string) {
  const response = await api.get<ApiResponse<TaskChecklist[]>>(
    `/tasks/${taskId}/checklists`,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
