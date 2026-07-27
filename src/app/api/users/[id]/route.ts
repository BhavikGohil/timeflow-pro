import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";

import { userSchema } from "@/features/users/schemas/user.schema";

import { requireAdmin } from "@/lib/auth/require-admin";

import { getUser } from "@/server/services/users/get-user";
import { updateUser } from "@/server/services/users/update-user";
import { deleteUser } from "@/server/services/users/delete-user";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const user = await getUser(id);

    if (!user) {
      return apiError("User not found", 404);
    }

    return apiSuccess(user);
  } catch (error) {
    console.error("GET /api/users/[id] ERROR:", error);

    return apiError("Failed to fetch user", 500);
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const auth = await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const { id } = await params;

    const body = await request.json();

    const validation = userSchema.safeParse(body);

    if (!validation.success) {
      return apiError(
        validation.error.issues[0]?.message ?? "Validation failed",
        400,
      );
    }

    const user = await updateUser(id, validation.data, auth.currentUser.id);

    return apiSuccess(user, "User updated successfully");
  } catch (error) {
    console.error("PATCH USER ERROR:", error);

    return apiError(
      error instanceof Error ? error.message : "Failed to update user",
      500,
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const auth = await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const { id } = await params;

    await deleteUser(id, auth.currentUser.id);

    return apiSuccess(null, "User deleted successfully");
  } catch (error) {
    console.error("DELETE USER ERROR:", error);

    return apiError(
      error instanceof Error ? error.message : "Failed to delete user",
      500,
    );
  }
}
