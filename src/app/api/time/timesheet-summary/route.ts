import { apiError, apiSuccess } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth/get-current-user";

import { getTimesheetSummary } from "@/server/services/time/get-timesheet-summary";

export async function GET() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return apiError("Unauthorized", 401);
    }

    const summary = await getTimesheetSummary({
      userId: user.id,
    });

    return apiSuccess(summary);
  } catch {
    return apiError("Failed to load summary");
  }
}
