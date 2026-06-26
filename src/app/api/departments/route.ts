import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";

import { createDepartmentSchema } from "@/features/departments/schemas/department.schema";

import { createDepartment } from "@/server/services/departments/create-department";
import { getDepartments } from "@/server/services/departments/get-departments";

import { permissions } from "@/lib/auth/permissions";
import { authorize } from "@/lib/auth/authorize";
import { getCurrentUser } from "@/lib/auth/get-current-user";

export async function GET(request: NextRequest) {
  try {
    const session = await getCurrentUser();

    authorize(session.role, permissions.departments.view);

    const { searchParams } = request.nextUrl;

    const page = Number(searchParams.get("page") ?? "1");

    const limit = Number(searchParams.get("limit") ?? "10");

    const search = searchParams.get("search") ?? undefined;

    const deletedParam = searchParams.get("deleted");

    const deleted =
      deletedParam === undefined
        ? undefined
        : deletedParam === "true";

    const sortBy = searchParams.get("sortBy") ?? undefined;

    const sortOrder =
      searchParams.get("sortOrder") === "asc"
        ? "asc"
        : "desc";

    const data = await getDepartments({
      page,
      limit,
      search,
      deleted,
      sortBy,
      sortOrder,
    });

    return apiSuccess(data);
  } catch (error) {
    console.error(error);

    return apiError("Failed to fetch departments");
  }
}

export async function POST(request: Request) {
  try {
    const session = await getCurrentUser();

    authorize(session.role, permissions.departments.create);

    const body = await request.json();

    const validation =
      createDepartmentSchema.safeParse(body);

    if (!validation.success) {
      return apiError(
        validation.error.issues[0]?.message ??
          "Validation failed",
        400,
      );
    }

    const department = await createDepartment(
      validation.data,
      session.id,
    );

    return apiSuccess(
      department,
      "Department created successfully",
      201,
    );
  } catch (error) {
    console.error("CREATE DEPARTMENT ERROR:", error);

    return apiError(
      error instanceof Error
        ? error.message
        : "Failed to create department",
      500,
    );
  }
}