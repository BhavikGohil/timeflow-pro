import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";
import type { TaskAttachment } from "../types/task.type";

export async function getTaskAttachments(
  taskId: string,
): Promise<TaskAttachment[]> {
  const response = await api.get<ApiResponse<TaskAttachment[]>>(
    `/tasks/${taskId}/attachments`,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
