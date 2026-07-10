import { api } from "@/lib/api";

import type { ProjectDetails } from "../types/project.type";

import type { ApiResponse } from "@/types/api-response";

export async function getProject(projectId: string): Promise<ProjectDetails> {
  const response = await api.get<ApiResponse<ProjectDetails>>(
    `/projects/${projectId}`,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
