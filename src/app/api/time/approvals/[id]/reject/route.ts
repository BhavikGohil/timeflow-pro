import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth/require-admin";
import { rejectTimesheet } from "@/server/services/time/reject-timesheet";


interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

interface RejectRequest {
  reason: string;
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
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

    const body = (await request.json()) as RejectRequest;

    const timeEntry = await rejectTimesheet({
      id,
      rejectedById: currentUser.id,
      reason: body.reason,
    });

    return apiSuccess(timeEntry);
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Failed to reject timesheet.",
    );
  }
}
