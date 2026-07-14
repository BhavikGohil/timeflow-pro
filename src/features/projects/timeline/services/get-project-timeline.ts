import { api } from "@/lib/api";

import type { ProjectTimelineResponse } from "../types/timeline.type";

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export async function getProjectTimeline() {
  const { data } = await api.get<ApiResponse<ProjectTimelineResponse>>(
    "/projects/timeline",
  );

  return data.data;
}