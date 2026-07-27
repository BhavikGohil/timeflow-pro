import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth/get-current-user";

import { getTimeEntry } from "@/server/services/time/get-time-entry";
import { updateTimeEntry } from "@/server/services/time/update-time-entry";
import { deleteTimeEntry } from "@/server/services/time/delete-time-entry";

export async function GET(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  },
) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const { id } = await params;

    const entry = await getTimeEntry(id);

    return apiSuccess(entry);
  } catch (error) {
    console.error(error);

    return apiError("Failed to fetch time entry");
  }
}

export async function PATCH(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  },
) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const { id } = await params;

    const body = await request.json();

    const entry = await updateTimeEntry({
      id,
      ...body,
      updatedBy: currentUser.id,
    });

    return apiSuccess(entry, "Time entry updated.");
  } catch (error) {
    console.error(error);

    return apiError("Failed to update time entry");
  }
}

export async function DELETE(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  },
) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const { id } = await params;

    await await deleteTimeEntry({
      id,
      deletedBy: currentUser.id,
    });

    return apiSuccess(null, "Time entry deleted.");
  } catch (error) {
    console.error(error);

    return apiError("Failed to delete time entry");
  }
}
