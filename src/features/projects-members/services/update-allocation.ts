import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

export async function updateAllocation(
  projectId: string,
  memberId: string,
  allocationPercentage: number,
) {
  const response = await api.patch<ApiResponse<null>>(
    `/projects/${projectId}/members/${memberId}`,
    {
      allocationPercentage,
    },
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
