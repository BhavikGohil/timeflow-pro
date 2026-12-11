import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth/get-current-user";

import { getTimeEntries } from "@/server/services/time/get-time-entries";
import { createTimeEntry } from "@/server/services/time/create-time-entry";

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

export async function POST(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const body = await request.json();

    const entry = await createTimeEntry({
      userId: currentUser.id,
      projectId: body.projectId,
      taskId: body.taskId,
      description: body.description,
      startTime: new Date(body.startTime),
      endTime: new Date(body.endTime),
      billable: body.billable,
    });

    return apiSuccess(entry);
  } catch (error) {
    console.error(error);

    return apiError("Failed to create time entry");
  }
}
