import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

import type { DepartmentDetails } from "../types/department";

export async function getDepartment(id: string) {
  const response = await api.get<
    ApiResponse<DepartmentDetails>
  >(`/departments/${id}`);

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}