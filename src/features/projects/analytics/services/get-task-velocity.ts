import { ApiResponse } from "@/types/api-response";
import type { TaskVelocityResponse } from "../types/velocity.type";
import { api } from "@/lib/api";

export async function getTaskVelocity() {
  const response = await api.get<ApiResponse<TaskVelocityResponse>>(
    "/projects/analytics/velocity",
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
