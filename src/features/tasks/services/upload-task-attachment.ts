import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";
import type { TaskAttachment } from "../types/task.type";

interface Props {
  taskId: string;
  file: File;
}

export async function uploadTaskAttachment({
  taskId,
  file,
}: Props): Promise<TaskAttachment> {
  const formData = new FormData();

  formData.append("file", file);

  console.log(formData instanceof FormData);
  console.log(formData.get("file"));

  const response = await api.post<ApiResponse<TaskAttachment>>(
    `/tasks/${taskId}/attachments`,
    formData,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
