import { NextRequest } from "next/server";

import {
  apiSuccess,
  apiError,
} from "@/lib/api-response";

import {
  getActivityLogs,
} from "@/server/services/activity/get-activity-logs";

export async function GET(
  request: NextRequest,
) {
  try {
    const params =
      request.nextUrl.searchParams;

    const result =
      await getActivityLogs({
        page:
          Number(params.get("page")) || 1,

        limit:
          Number(params.get("limit")) || 20,

        search:
          params.get("search") ||
          undefined,

        action:
          params.get("action") ||
          undefined,

        userId:
          params.get("userId") ||
          undefined,

        from:
          params.get("from") ||
          undefined,

        to:
          params.get("to") ||
          undefined,
      });

    return apiSuccess(result);
  } catch (error) {
    console.error(error);

    return apiError(
      "Failed to load activity logs",
    );
  }
}