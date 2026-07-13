import { apiError, apiSuccess } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth/get-current-user";
import { getUpcomingDeadlines } from "@/server/services/projects/dashboard/get-upcoming-deadlines";

export async function GET() {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const data = await getUpcomingDeadlines();

    return apiSuccess(data, "Upcoming deadlines retrieved successfully");
  } catch (error) {
    console.error(error);

    return apiError("Failed to retrieve upcoming deadlines");
  }
}
