import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

import type {
  BulkDeleteDepartmentRequest,
  BulkDeleteDepartmentResponse,
} from "../types/department";

export async function bulkDeleteDepartments(
  data: BulkDeleteDepartmentRequest,
) {
  const response = await api.post<
    ApiResponse<BulkDeleteDepartmentResponse>
  >("/departments/bulk-delete", data);

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}