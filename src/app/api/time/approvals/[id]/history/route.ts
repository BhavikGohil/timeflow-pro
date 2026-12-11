import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";
import { requireAdmin } from "@/lib/auth/require-admin";

import { getTimesheetApprovalHistory } from "@/server/services/time/get-timesheet-approval-history";

interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(_: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;

    const auth = await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const history = await getTimesheetApprovalHistory(id);

    return apiSuccess(history);
  } catch (error) {
    return apiError(
      error instanceof Error
        ? error.message
        : "Failed to load approval history.",
    );
  }
}
