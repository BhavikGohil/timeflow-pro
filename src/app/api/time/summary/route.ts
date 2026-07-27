import { apiError, apiSuccess } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth/get-current-user";

import { getTimeSummary } from "@/server/services/time/get-time-summary";

export async function GET() {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const summary = await getTimeSummary(currentUser.id);

    return apiSuccess(summary);
  } catch (error) {
    console.error(error);

    return apiError("Failed to fetch time summary");
  }
}
