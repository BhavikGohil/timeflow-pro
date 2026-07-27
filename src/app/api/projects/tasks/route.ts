import { apiError, apiSuccess } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth/require-admin";
import { getTaskStatusBreakdown } from "@/server/services/projects/dashboard/get-task-status-breakdown";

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

    const data = await getTaskStatusBreakdown();

    return apiSuccess(data, "Task status retrieved successfully");
  } catch (error) {
    console.error(error);

    return apiError("Failed to retrieve task status");
  }
}
