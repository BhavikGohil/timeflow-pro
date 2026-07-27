import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth/get-current-user";

import { stopTimer } from "@/server/services/time/stop-timer";

export async function PATCH(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  },
) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const { id } = await params;

    const entry = await stopTimer({
      id,
      userId: currentUser.id,
    });

    return apiSuccess(entry, "Timer stopped.");
  } catch (error) {
    console.error(error);

    return apiError("Failed to stop timer");
  }
}
