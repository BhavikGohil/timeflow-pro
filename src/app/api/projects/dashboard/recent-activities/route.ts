import { apiError, apiSuccess } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth/get-current-user";
import { getRecentActivities } from "@/server/services/projects/dashboard/get-recent-activities";

export async function GET() {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const data = await getRecentActivities();

    return apiSuccess(data, "Recent activities loaded successfully");
  } catch (error) {
    console.error(error);

    return apiError("Failed to load recent activities");
  }
}
