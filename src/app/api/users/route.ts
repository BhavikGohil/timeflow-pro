import { NextRequest } from "next/server";
import { UserRole } from "@prisma/client";

import { apiError, apiSuccess } from "@/lib/api-response";

import { userSchema } from "@/features/users/schemas/user.schema";

import { createUser } from "@/server/services/users/create-user";
import { getUsers } from "@/features/users/services/get-users";

// TODO: Replace with Auth.js session
const getCurrentUser = async () => {
  return {
    id: "admin-user-id",
    role: UserRole.ADMIN,
  };
};

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;

    const page = Number(searchParams.get("page") ?? "1");

    const limit = Number(searchParams.get("limit") ?? "10");

    const search = searchParams.get("search") ?? undefined;

    const departmentId = searchParams.get("departmentId") ?? undefined;

    const roleParam = searchParams.get("role");

    const role =
      roleParam && Object.values(UserRole).includes(roleParam as UserRole)
        ? (roleParam as UserRole)
        : undefined;

    const data = await getUsers({
      page,
      limit,
      search,
      role,
      departmentId,
    });

    return apiSuccess(data);
  } catch (error) {
    console.error(error);

    return apiError("Failed to fetch users");
  }
}

export async function POST(request: Request) {
  try {
    const session = await getCurrentUser();

    if (session.role !== UserRole.ADMIN) {
      return apiError("Unauthorized", 403);
    }

    const body = await request.json();

    const validation = userSchema.safeParse(body);

    if (!validation.success) {
      return apiError(
        validation.error.issues[0]?.message ?? "Validation failed",
        400,
      );
    }

    const user = await createUser(validation.data, session.id);

    return apiSuccess(user, "User created successfully", 201);
  } catch (error) {
    console.error("GET /api/users ERROR:", error);

    return Response.json(
      {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    );
  }
}
