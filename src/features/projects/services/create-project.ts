import { api } from "@/lib/api";

import type { Project, ProjectFormData } from "../types/project.type";

import type { ApiResponse } from "@/types/api-response";

export async function createProject(data: ProjectFormData) {
  const response = await api.post<ApiResponse<Project>>("/projects", data);

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
