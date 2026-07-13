import { apiError, apiSuccess } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth/get-current-user";
import { getTaskStatusBreakdown } from "@/server/services/projects/dashboard/get-task-status-breakdown";

export async function GET() {
  try {
    const currentUser = await getCurrentUser();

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
