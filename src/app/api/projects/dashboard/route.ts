import { apiError, apiSuccess } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth/require-admin";
import { getProjectDashboard } from "@/server/services/projects/dashboard/get-project-dashboard";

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

    const dashboard = await getProjectDashboard();

    return apiSuccess(dashboard, "Project dashboard retrieved successfully");
  } catch (error) {
    console.error("Get Project Dashboard Error:", error);

    return apiError("Failed to retrieve project dashboard");
  }
}
