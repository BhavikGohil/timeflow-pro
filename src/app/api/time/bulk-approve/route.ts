import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth/require-admin";

import { bulkApproveTimesheets } from "@/server/services/time/bulk-approve-timesheets";

export async function PATCH(request: NextRequest) {
  try {
    const auth = await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const body = await request.json();

    const result = await bulkApproveTimesheets({
      ids: body.ids,
      approvedById: auth.currentUser.id,
    });

    return apiSuccess(result, "Timesheets approved.");
  } catch (error) {
    console.error(error);

    return apiError("Failed to bulk approve timesheets");
  }
}
