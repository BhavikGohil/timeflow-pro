import { apiError, apiSuccess } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth/require-admin";
import { getRecentActivities } from "@/server/services/projects/dashboard/get-recent-activities";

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

    const data = await getRecentActivities();

    return apiSuccess(data, "Recent activities loaded successfully");
  } catch (error) {
    console.error(error);

    return apiError("Failed to load recent activities");
  }
}
