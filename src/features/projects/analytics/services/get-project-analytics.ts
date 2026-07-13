import type { ProjectAnalyticsResponse } from "../types/analytics.type";
import { api } from "@/lib/api";

export async function getProjectAnalytics() {
  const { data } = await api.get<ProjectAnalyticsResponse>(
    "/projects/analytics",
  );

  return data;
}
