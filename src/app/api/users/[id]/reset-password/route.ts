import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";

import { resetUserPassword } from "@/server/services/users/reset-user-password";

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
    const { id } = await params;

    const body = await request.json();

    const user = await resetUserPassword({
      userId: id,

      password: body.password,

      forcePasswordChange: body.forcePasswordChange,

      updatedBy: "admin-user-id",
    });

    return apiSuccess(user, "Password reset successfully.");
  } catch (error) {
    console.error(error);

    return apiError("Failed to Password reset.", 500);
  }
}
