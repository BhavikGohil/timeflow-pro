import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth/get-current-user";

import { getTimeEntries } from "@/server/services/time/get-time-entries";

export async function GET(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const { searchParams } = new URL(request.url);

    const page = Number(searchParams.get("page") ?? 1);
    const limit = Number(searchParams.get("limit") ?? 10);

    const result = await getTimeEntries({
      userId: currentUser.id,
      page,
      limit,
    });

    return apiSuccess(result);
  } catch (error) {
    console.error(error);

    return apiError("Failed to fetch time entries");
  }
}
