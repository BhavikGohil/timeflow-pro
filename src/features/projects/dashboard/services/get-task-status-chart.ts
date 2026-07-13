import { api } from "@/lib/api";
import type { TaskStatusChartResponse } from "../types/task-status-chart.type";

interface ApiResponse {
  success: boolean;

  message: string;

  data: TaskStatusChartResponse;
}

export async function getTaskStatusChart() {
  const { data } = await api.get<ApiResponse>(
    "/projects/dashboard/task-status",
  );

  return data.data.summary;
}
