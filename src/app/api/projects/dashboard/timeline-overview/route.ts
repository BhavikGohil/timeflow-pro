import { apiError, apiSuccess } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth/get-current-user";
import { getTimelineOverview } from "@/server/services/projects/dashboard/get-timeline-overview";

export async function GET() {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const data = await getTimelineOverview();

    return apiSuccess(data, "Timeline overview loaded successfully");
  } catch (error) {
    console.error(error);

    return apiError("Failed to load timeline overview");
  }
}
