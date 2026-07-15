import { apiError, apiSuccess } from "@/lib/api-response";

import { getActivitySummary } from "@/server/services/projects/activity/get-activity-summary";

export async function GET() {
  try {
    const summary = await getActivitySummary();

    return apiSuccess(summary, "Activity summary fetched successfully");
  } catch (error) {
    console.error(error);

    return apiError("Failed to fetch activity summary");
  }
}
