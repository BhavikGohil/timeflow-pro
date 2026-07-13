import { timelineOverviewResponseSchema } from "../schemas/timeline-overview.schema";
import type { TimelineOverviewResponse } from "../types/timeline-overview.type";
import { api } from "@/lib/api";

interface ApiResponse {
  success: boolean;

  message: string;

  data: TimelineOverviewResponse;
}

export async function getTimelineOverview() {
  const { data } = await api.get<ApiResponse>(
    "/projects/dashboard/timeline-overview",
  );

  return timelineOverviewResponseSchema.parse(data.data).timelines;
}
