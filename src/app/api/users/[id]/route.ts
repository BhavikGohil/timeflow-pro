import { NextRequest } from "next/server";
import { apiError, apiSuccess } from "@/lib/api-response";

import { getUser } from "@/server/services/users/get-user";
import { prisma } from "@/lib/prisma";
import { userSchema } from "@/features/users/schemas/user.schema";
import { updateUser } from "@/server/services/users/update-user";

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

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const user = await prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      return apiError("User not found", 404);
    }

    await prisma.user.update({
      where: { id },
      data: {
        deletedAt: new Date(),

        employeeCode: `${user!.employeeCode}_DELETED_${Date.now()}`,

        email: `${Date.now()}_${user!.email}`,
      },
    });

    return apiSuccess(null, "User deleted successfully");
  } catch (error) {
    console.error("DELETE USER ERROR:", error);

    return apiError(
      error instanceof Error ? error.message : "Failed to delete user",
      500,
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const body = await request.json();

    const validation =
      userSchema.safeParse(body);

    if (!validation.success) {
      return apiError(
        validation.error.issues[0]?.message ??
          "Validation failed",
        400,
      );
    }

    const currentUserId =
      "admin-user-id";

    const user =
      await updateUser(
        id,
        validation.data,
        currentUserId,
      );

    return apiSuccess(
      user,
      "User updated successfully",
    );
  } catch (error) {
    console.error(
      "PATCH USER ERROR:",
      error,
    );

    return apiError(
      error instanceof Error
        ? error.message
        : "Failed to update user",
      500,
    );
  }
}