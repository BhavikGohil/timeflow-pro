import { apiError, apiSuccess } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth/get-current-user";
import { getProjectDashboard } from "@/server/services/projects/dashboard/get-project-dashboard";

export async function GET() {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const dashboard = await getProjectDashboard();

    return apiSuccess(dashboard, "Project dashboard retrieved successfully");
  } catch (error) {
    console.error("Get Project Dashboard Error:", error);

    return apiError("Failed to retrieve project dashboard");
  }
}
