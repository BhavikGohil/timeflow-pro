import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth/require-admin";
import { bulkApproveTimesheets } from "@/server/services/time/bulk-approve-timesheets";

interface BulkApproveRequest {
  ids: string[];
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

    const body = (await request.json()) as BulkApproveRequest;

    const result = await bulkApproveTimesheets({
      ids: body.ids,
      approvedById: currentUser.id,
    });

    return apiSuccess(result);
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Failed to approve timesheets.",
    );
  }
}
