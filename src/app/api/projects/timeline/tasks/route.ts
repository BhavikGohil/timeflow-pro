import { apiError, apiSuccess } from "@/lib/api-response";

import { getTaskTimeline } from "@/server/services/projects/timeline/get-task-timeline";

export async function GET() {
  try {
    const tasks = await getTaskTimeline();

    return apiSuccess(tasks);
  } catch (error) {
    return apiError(
      error instanceof Error
        ? error.message
        : "Failed to fetch project timeline.",
    );
  }
}
