import { api } from "@/lib/api";

import type { Project } from "../types/project.type";

import type { ApiResponse } from "@/types/api-response";

export async function archiveProject(id: string) {
  const response = await api.delete<ApiResponse<Project>>(`/projects/${id}`);

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
