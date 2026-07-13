import { api } from "@/lib/api";
import { TeamSummaryResponse } from "../schemas/team-summary.schema";

interface ApiResponse {
  success: boolean;
  message: string;
  data: TeamSummaryResponse;
}

export async function getTeamSummary() {
  const { data } = await api.get<ApiResponse>("/projects/dashboard/team");

  return data.data.summary;
}
