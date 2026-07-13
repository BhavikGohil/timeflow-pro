import { apiError, apiSuccess } from "@/lib/api-response";

import { getProjectActivities } from "@/server/services/projects/activity/get-project-activities";

export async function GET() {
  try {
    const data = await getProjectActivities();

    return apiSuccess(data, "Project activities fetched successfully");
  } catch (error) {
    console.error(error);

    return apiError("Failed to fetch project activities");
  }
}
