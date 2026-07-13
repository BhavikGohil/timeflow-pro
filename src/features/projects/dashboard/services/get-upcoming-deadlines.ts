import { api } from "@/lib/api";
import type { UpcomingDeadlinesResponse } from "../types/upcoming-deadlines.type";

interface ApiResponse {
  success: boolean;

  message: string;

  data: UpcomingDeadlinesResponse;
}

export async function getUpcomingDeadlines() {
  const { data } = await api.get<ApiResponse>(
    "/projects/dashboard/upcoming-deadlines",
  );

  return data.data.deadlines;
}
