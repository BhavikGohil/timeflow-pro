

import { api } from "@/lib/api";
import type { TaskStatusResponse } from "../types/task-status.type";

interface ApiResponse {
  success: boolean;
  message: string;
  data: TaskStatusResponse;
}

export async function getTaskStatusBreakdown() {
  const { data } = await api.get<ApiResponse>(
    "/projects/dashboard/tasks",
  );

  return data.data.summary;
}
