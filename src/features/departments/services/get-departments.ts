import { api } from "@/lib/api";

import type {
  DepartmentListResponse,
  GetDepartmentsParams,
} from "../types/department";

import type { ApiResponse } from "@/types/api-response";

export async function getDepartments(
  params?: GetDepartmentsParams,
) {
  const response = await api.get<
    ApiResponse<DepartmentListResponse>
  >("/departments", {
    params,
  });

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}