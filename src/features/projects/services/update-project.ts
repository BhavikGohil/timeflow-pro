import { api } from "@/lib/api";

import type { Project, ProjectFormData } from "../types/project.type";

import type { ApiResponse } from "@/types/api-response";

export async function updateProject(
  projectId: string,
  data: Partial<ProjectFormData>,
) {
  const response = await api.put<ApiResponse<Project>>(`/projects/${projectId}`, data);

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
