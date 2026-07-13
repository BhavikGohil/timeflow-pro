import { api } from "@/lib/api";
import type { ProjectAnalyticsResponse } from "../types/analytics.type";
import { ApiResponse } from "@/types/api-response";

export async function getProjectAnalytics() {
  const response = await api.get<ApiResponse<ProjectAnalyticsResponse>>(
    "/projects/analytics",
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}