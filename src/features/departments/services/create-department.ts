import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

import type { Department } from "../types/department";
import type { CreateDepartmentInput } from "../schemas/department.schema";

export async function createDepartment(
  data: CreateDepartmentInput,
) {
  const response = await api.post<
    ApiResponse<Department>
  >("/departments", data);

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}