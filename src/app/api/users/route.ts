import { NextRequest } from "next/server";
import { UserRole, UserStatus } from "@prisma/client";

import { apiError, apiSuccess } from "@/lib/api-response";

import { userSchema } from "@/features/users/schemas/user.schema";

import { createUser } from "@/server/services/users/create-user";
import { getUsers } from "@/server/services/users/get-users";

import { permissions } from "@/lib/auth/permissions";
import { authorize } from "@/lib/auth/authorize";
import { getCurrentUser } from "@/lib/auth/get-current-user";

export async function GET(request: NextRequest) {
  try {
    const session = await getCurrentUser();

    authorize(session.role, permissions.users.view);

    const { searchParams } = request.nextUrl;

    const page = Number(searchParams.get("page") ?? "1");

    const limit = Number(searchParams.get("limit") ?? "10");

    const search = searchParams.get("search") ?? undefined;

    const departmentName = searchParams.get("departmentName") ?? undefined;

    const roleParam = searchParams.get("role");

    const role =
      roleParam && Object.values(UserRole).includes(roleParam as UserRole)
        ? (roleParam as UserRole)
        : undefined;

    const statusParam = searchParams.get("status");

    const status =
      statusParam &&
      Object.values(UserStatus).includes(statusParam as UserStatus)
        ? (statusParam as UserStatus)
        : undefined;

    const createdFrom = searchParams.get("createdFrom") ?? undefined;

    const createdTo = searchParams.get("createdTo") ?? undefined;
    const sortBy = searchParams.get("sortBy") ?? undefined;

    const sortOrder = searchParams.get("sortOrder") === "asc" ? "asc" : "desc";

    const data = await getUsers({
      page,
      limit,
      search,
      role,
      departmentName,
      status,
      createdFrom,
      createdTo,
      sortBy,
      sortOrder,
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

    authorize(session.role, permissions.users.create);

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
    console.error("CREATE USER ERROR:", error);

    return apiError(
      error instanceof Error ? error.message : "Failed to create user",
      500,
    );
  }
}
