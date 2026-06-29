import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

import type { Department } from "../types/department";
import type { UpdateDepartmentRequest } from "../types/department";

export async function updateDepartment(
  id: string,
  data: UpdateDepartmentRequest,
) {
  const response = await api.patch<
    ApiResponse<Department>
  >(`/departments/${id}`, data);

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}