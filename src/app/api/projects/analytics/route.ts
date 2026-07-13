import { apiError, apiSuccess } from "@/lib/api-response";

import { getProjectAnalytics } from "@/server/services/projects/analytics/get-project-analytics";

export async function GET() {
  try {
    const analytics = await getProjectAnalytics();

    return apiSuccess(analytics);
  } catch (error) {
    console.error(error);

    return apiError("Failed to fetch project activities");
  }
}
