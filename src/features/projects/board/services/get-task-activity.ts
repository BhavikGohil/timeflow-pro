import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

export interface TaskActivity {
  id: string;

  action: string;

  description: string;

  createdAt: string;

  user: {
    id: string;

    firstName: string;

    lastName: string;

    avatarUrl: string | null;
  };
}

export async function getTaskActivity(
  projectId: string,
  taskId: string,
): Promise<TaskActivity[]> {
  const response = await api.get<
    ApiResponse<{
      activities: TaskActivity[];
    }>
  >(`/projects/${projectId}/tasks/${taskId}/activity`);

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data.activities;
}
