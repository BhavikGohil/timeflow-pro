import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth/get-current-user";

import { startTimer } from "@/server/services/time/start-timer";

export async function POST(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const body = await request.json();

    const entry = await startTimer({
      userId: currentUser.id,
      projectId: body.projectId,
      taskId: body.taskId,
      description: body.description,
    });

    return apiSuccess(entry, "Timer started.");
  } catch (error) {
    console.error(error);

    return apiError("Failed to start timer");
  }
}
