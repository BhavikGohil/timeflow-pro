import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth/require-admin";
import { approveTimesheet } from "@/server/services/time/approve-timesheet";


interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

export async function PATCH(_: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;

    const auth = await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const currentUser = auth.currentUser;

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const timeEntry = await approveTimesheet({
      id,
      approvedById: currentUser.id,
    });

    return apiSuccess(timeEntry);
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Failed to approve timesheet.",
    );
  }
}
