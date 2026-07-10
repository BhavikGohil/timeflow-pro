import { NextRequest } from "next/server";
import { apiError, apiSuccess } from "@/lib/api-response";
import { getTaskActivities } from "@/server/services/task-activities/get-task-activities";

interface RouteContext {
  params: Promise<{
    projectId: string;
    taskId: string;
  }>;
}

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { taskId } = await context.params;

    const activities = await getTaskActivities({
      taskId,
    });

    return apiSuccess({
      activities,
    });
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
      404,
    );
  }
}
