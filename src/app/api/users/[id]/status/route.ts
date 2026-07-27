import { NextRequest } from "next/server";
import { UserStatus } from "@prisma/client";
import { apiError, apiSuccess } from "@/lib/api-response";
import { changeUserStatus } from "@/server/services/users/change-user-status";
import { changeUserStatusSchema } from "@/features/users/schemas/change-status.schema";
import { requireAdmin } from "@/lib/auth/require-admin";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const auth = await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const currentUser = auth.currentUser;

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const { id } = await params;

    const body = await request.json();

    const parsed = changeUserStatusSchema.safeParse(body);

    if (!parsed.success) {
      return apiError(parsed.error.issues[0].message, 400);
    }

    const user = await changeUserStatus({
      userId: id,
      status: parsed.data.status as UserStatus,
      performedBy: currentUser.id,
    });

    return apiSuccess(user, "User status updated successfully.");
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Unable to update user status.",
      500,
    );
  }
}
