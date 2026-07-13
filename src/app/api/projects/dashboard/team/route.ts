import { apiError, apiSuccess } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth/get-current-user";
import { getTeamSummary } from "@/server/services/projects/dashboard/get-team-summary";

export async function GET() {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const data = await getTeamSummary();

    return apiSuccess(data, "Team summary retrieved successfully");
  } catch (error) {
    console.error(error);

    return apiError("Failed to retrieve team summary");
  }
}
