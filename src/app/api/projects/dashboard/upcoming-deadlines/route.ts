import { apiError, apiSuccess } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth/require-admin";
import { getUpcomingDeadlines } from "@/server/services/projects/dashboard/get-upcoming-deadlines";

export async function GET() {
  try {
    const auth = await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const currentUser = auth.currentUser;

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
