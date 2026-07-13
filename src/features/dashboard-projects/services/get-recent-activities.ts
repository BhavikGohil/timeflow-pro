import type { RecentActivityResponse } from "../types/recent-activity.type";
import { api } from "@/lib/api";

interface ApiResponse {
  success: boolean;
  message: string;
  data: RecentActivityResponse;
}

export async function getRecentActivities() {
  const { data } = await api.get<ApiResponse>(
    "/projects/dashboard/recent-activities",
  );

  return data.data.activities;
}