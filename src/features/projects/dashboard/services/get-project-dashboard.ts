import { api } from "@/lib/api";
import type { ProjectDashboardSummary } from "../types/dashboard.type";

interface ApiResponse {
  success: boolean;

  message: string;

  data: ProjectDashboardSummary;
}

export async function getProjectDashboard() {
  const { data } = await api.get<ApiResponse>("/projects/dashboard");

  return data.data;
}
