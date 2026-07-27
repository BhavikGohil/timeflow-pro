import { apiError, apiSuccess } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth/require-admin";
import { getProjectProgressChart } from "@/server/services/projects/dashboard/get-project-progress-chart";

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

    const data = await getProjectProgressChart();

    return apiSuccess(data, "Project progress chart retrieved successfully");
  } catch (error) {
    console.error(error);

    return apiError("Failed to load project progress chart");
  }
}
