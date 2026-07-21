import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

import { TaskComment } from "../../tasks/types/task.type";
import { CommentFormData } from "@/features/task-comments/schemas/comment-schema";

interface Props {
  commentId: string;
  data: CommentFormData;
}

export async function updateComment({
  commentId,
  data,
}: Props): Promise<TaskComment> {
  const response = await api.patch<ApiResponse<TaskComment>>(
    `/tasks/comments/${commentId}`,
    data,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
