import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

import type { TaskChecklist } from "../types/task-checklist.type";

interface Props {
  taskId: string;
  title: string;
}

export async function createTaskChecklist({
  taskId,
  title,
}: Props): Promise<TaskChecklist> {
  const response = await api.post<ApiResponse<TaskChecklist>>(
    `/tasks/${taskId}/checklists`,
    {
      title,
    },
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
