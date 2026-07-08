import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

import type { CommentFormData } from "../schemas/comment-schema";
import type { TaskComment } from "../types/comment.type";

interface Props {
  taskId: string;
  data: CommentFormData;
}

export async function createComment({ taskId, data }: Props) {
  const response = await api.post<ApiResponse<TaskComment>>(
    `/tasks/${taskId}/comments`,
    data,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
