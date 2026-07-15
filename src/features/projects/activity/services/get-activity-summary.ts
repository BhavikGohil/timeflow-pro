import { api } from "@/lib/api";

import type { ActivitySummary } from "../types/activity-summary.type";

interface ApiResponse<T> {
  success: boolean;

  message: string;

  data: T;
}

export async function getActivitySummary() {
  const { data } = await api.get<ApiResponse<ActivitySummary>>(
    "/projects/activity/summary",
  );

  return data.data;
}
