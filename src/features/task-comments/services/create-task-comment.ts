import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

interface Props {
  taskId: string;
  comment: string;
}

export async function createTaskComment({ taskId, comment }: Props) {
  const response = await api.post<ApiResponse<null>>(
    `/tasks/${taskId}/comments`,
    {
      comment,
    },
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
