import { apiError, apiSuccess } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth/get-current-user";

import { getRunningTimer } from "@/server/services/time/get-running-timer";

export async function GET() {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const timer = await getRunningTimer(currentUser.id);

    return apiSuccess(timer);
  } catch (error) {
    console.error(error);

    return apiError("Failed to fetch running timer");
  }
}
