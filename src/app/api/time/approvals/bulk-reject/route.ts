import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth/require-admin";

import { bulkRejectTimesheets } from "@/server/services/time/bulk-reject-timesheets";

interface RequestBody {
  ids: string[];
  reason: string;
}

export async function PATCH(request: NextRequest) {
  try {
    const auth = await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const currentUser = auth.currentUser;

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const body = (await request.json()) as RequestBody;

    const result = await bulkRejectTimesheets({
      ids: body.ids,
      reason: body.reason,
      rejectedById: currentUser.id,
    });

    return apiSuccess(result);
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Failed to reject timesheets.",
    );
  }
}
