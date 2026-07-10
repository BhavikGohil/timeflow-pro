import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

import type { ProjectActivity } from "../types/project-activity.type";

export async function getProjectActivities(
  projectId: string,
): Promise<ProjectActivity[]> {
  const response = await api.get<ApiResponse<ProjectActivity[]>>(
    `/projects/${projectId}/activity`,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}