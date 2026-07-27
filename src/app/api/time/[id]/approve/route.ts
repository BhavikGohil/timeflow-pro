import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth/require-admin";

import { approveTimesheet } from "@/server/services/time/approve-timesheet";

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

    const entry = await approveTimesheet({
      id,
      approvedById: auth.currentUser.id,
    });

    return apiSuccess(entry, "Timesheet approved.");
  } catch (error) {
    console.error(error);

    return apiError("Failed to approve timesheet");
  }
}
