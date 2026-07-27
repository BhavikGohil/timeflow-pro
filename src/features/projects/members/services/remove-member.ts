import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

export async function removeMember(projectId: string, memberId: string) {
  const response = await api.delete<ApiResponse<null>>(
    `/projects/${projectId}/members/${memberId}`,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
