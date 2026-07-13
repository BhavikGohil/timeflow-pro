import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

import type { ProjectDocument } from "../types/project-document.type";

export async function getProjectDocuments(
  projectId: string,
): Promise<ProjectDocument[]> {
  const response = await api.get<ApiResponse<ProjectDocument[]>>(
    `/projects/${projectId}/documents`,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
