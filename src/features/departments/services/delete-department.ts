import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

export async function deleteDepartment(id: string) {
  const response = await api.delete<
    ApiResponse<null>
  >(`/departments/${id}`);

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data;
}