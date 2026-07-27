import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth/require-admin";

import { rejectTimesheet } from "@/server/services/time/reject-timesheet";

export async function PATCH(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  },
) {
  try {
    const auth = await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const { id } = await params;

    const body = await request.json();

    const result = await rejectTimesheet({
      id,
      reason: body.reason,
      rejectedById: auth.currentUser.id,
    });

    return apiSuccess(result, "Timesheet rejected.");
  } catch (error) {
    console.error(error);

    return apiError("Failed to reject timesheet");
  }
}
