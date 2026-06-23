import { api } from "@/lib/api";
import { ApiResponse } from "@/types/api-response";

export interface Department {
  id: string;
  name: string;
}

export async function getDepartments() {
  const response =
    await api.get<
      ApiResponse<Department[]>
    >("/departments");

  if (!response.data.success) {
    throw new Error(
      response.data.message,
    );
  }

  return response.data.data;
}