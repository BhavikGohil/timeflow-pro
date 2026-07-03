import { api } from "@/lib/api";

import type {
  GetProjectsParams,
  ProjectListResponse,
} from "../types/project.type";

import type { ApiResponse } from "@/types/api-response";

export async function getProjects(params?: GetProjectsParams) {
  const response = await api.get<ApiResponse<ProjectListResponse>>(
    "/projects",
    {
      params,
    },
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
