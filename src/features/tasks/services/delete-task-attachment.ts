import { api } from "@/lib/api";
import type { ApiResponse } from "@/types/api-response";

interface Props {
  taskId: string;
  attachmentId: string;
}

export async function deleteTaskAttachment({ taskId, attachmentId }: Props) {
  const response = await api.delete<ApiResponse<null>>(
    `/tasks/${taskId}/attachments/${attachmentId}`,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
