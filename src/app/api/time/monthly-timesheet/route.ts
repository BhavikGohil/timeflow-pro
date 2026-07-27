import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth/get-current-user";

import { getMonthlyTimesheet } from "@/server/services/time/get-monthly-timesheet";

export async function GET(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const { searchParams } = new URL(request.url);

    const month = Number(searchParams.get("month"));
    const year = Number(searchParams.get("year"));

    const result = await getMonthlyTimesheet({
      userId: currentUser.id,
      month,
      year,
    });

    return apiSuccess(result);
  } catch (error) {
    console.error(error);

    return apiError("Failed to fetch monthly timesheet");
  }
}
