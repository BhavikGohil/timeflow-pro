import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";

import { updateTimeEntry } from "@/server/services/time/update-time-entry";
import { deleteTimeEntry } from "@/server/services/time/delete-time-entry";
import { requireAdmin } from "@/lib/auth/require-admin";

interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const auth = await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const { id } = await params;

    const body = await request.json();

    const data = await updateTimeEntry({
      id,
      ...body,
    });

    return apiSuccess(data);
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
    );
  }
}

export async function DELETE(_: NextRequest, { params }: RouteContext) {
  try {
    const auth = await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const { id } = await params;

    await deleteTimeEntry({
      id,
      deletedBy: auth.currentUser.id,
    });

    return apiSuccess(null);
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
    );
  }
}
