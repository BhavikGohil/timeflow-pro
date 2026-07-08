import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

import type { TaskFormData } from "../schemas/task-schema";

interface Props {
  projectId: string;
  data: TaskFormData;
}

export async function createTask({ projectId, data }: Props) {
  const response = await api.post<ApiResponse<null>>(
    `/projects/${projectId}/tasks`,
    data,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}