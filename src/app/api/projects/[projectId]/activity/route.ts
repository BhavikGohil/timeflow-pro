import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";
import { getProjectActivities } from "@/server/services/projects/activities/get-project-activities";

interface RouteContext {
  params: Promise<{
    projectId: string;
  }>;
}

export async function GET(_request: NextRequest, { params }: RouteContext) {
  try {
    const { projectId } = await params;

    const activities = await getProjectActivities({
      projectId,
    });

   return apiSuccess(activities);
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
      400,
    );
  }
}
