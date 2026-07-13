import type { ProjectActivityResponse } from "../types/project-activity.type";
import { api } from "@/lib/api";

interface ApiResponse {
  success: boolean;

  message: string;

  data: ProjectActivityResponse;
}

export async function getProjectActivities() {
  const { data } = await api.get<ApiResponse>("/projects/activity");

  return data.data;
}
