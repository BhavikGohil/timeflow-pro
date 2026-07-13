

import { api } from "@/lib/api";
import type { ProjectProgressChartResponse } from "../types/progress-chart.type";

interface ApiResponse {
  success: boolean;
  message: string;
  data: ProjectProgressChartResponse;
}

export async function getProjectProgressChart() {
  const { data } = await api.get<ApiResponse>(
    "/projects/dashboard/progress",
  );

  return data.data;
}
