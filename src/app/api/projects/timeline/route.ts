import { apiError, apiSuccess } from "@/lib/api-response";

import { getProjectTimeline } from "@/server/services/projects/timeline/get-project-timeline";

export async function GET() {
  try {
    const timeline = await getProjectTimeline();

    return apiSuccess(timeline);
  } catch (error) {
    return apiError(
      error instanceof Error
        ? error.message
        : "Failed to fetch project timeline.",
    );
  }
}
