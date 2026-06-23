import { NextRequest } from "next/server";
import { apiError, apiSuccess } from "@/lib/api-response";

import { getUser } from "@/server/services/users/get-user";
import { prisma } from "@/lib/prisma";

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
