import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth/get-current-user";

import { resetUserPassword } from "@/server/services/users/reset-user-password";
import { requireAdmin } from "@/lib/auth/require-admin";

export async function PATCH(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  },
) {
  try {
    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    if (currentUser.role !== "ADMIN") {
      return apiError("Forbidden", 403);
    }

    const { id } = await params;

    const body = await request.json();
    const auth = await requireAdmin();

    if (auth.error) {
      return auth.error;
    }
    const user = await resetUserPassword({
      userId: id,
      password: body.password,
      forcePasswordChange: body.forcePasswordChange,
      updatedBy: auth.currentUser.id,
    });

    return apiSuccess(user, "Password reset successfully.");
  } catch (error) {
    console.error(error);

    return apiError("Failed to reset password.", 500);
  }
}
