import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

export async function deleteTaskAttachment(attachmentId: string) {
  const response = await api.delete<ApiResponse<null>>(
    `/tasks/attachments/${attachmentId}`,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
