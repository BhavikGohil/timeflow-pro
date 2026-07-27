import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth/require-admin";

import { unlockTimesheet } from "@/server/services/time/unlock-timesheet";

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

    const result = await unlockTimesheet({
      id,
      unlockedById: auth.currentUser.id,
    });

    return apiSuccess(result, "Timesheet unlocked.");
  } catch (error) {
    console.error(error);

    return apiError("Failed to unlock timesheet");
  }
}
