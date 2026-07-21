import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

interface Props {
  commentId: string;
}

export async function deleteComment({ commentId }: Props) {
  const response = await api.delete<ApiResponse<null>>(
    `/tasks/comments/${commentId}`,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
