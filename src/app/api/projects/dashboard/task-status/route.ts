import { apiError, apiSuccess } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth/require-admin";
import { getTaskStatusChart } from "@/server/services/projects/dashboard/get-task-status-chart";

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

    const data = await getTaskStatusChart();

    return apiSuccess(data, "Task status chart loaded successfully");
  } catch (error) {
    console.error(error);

    return apiError("Failed to load task status chart");
  }
}
