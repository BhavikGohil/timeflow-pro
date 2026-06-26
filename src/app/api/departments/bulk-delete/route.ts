import { apiError, apiSuccess } from "@/lib/api-response";

import { authorize } from "@/lib/auth/authorize";
import { getCurrentUser } from "@/lib/auth/get-current-user";
import { permissions } from "@/lib/auth/permissions";

import { bulkDeleteDepartmentSchema } from "@/features/departments/schemas/bulk-delete-department.schema";

import { bulkDeleteDepartments } from "@/server/services/departments/bulk-delete-departments";

export async function POST(request: Request) {
  try {
    const session = await getCurrentUser();

    authorize(session.role, permissions.departments.delete);

    const body = await request.json();

    const validation =
      bulkDeleteDepartmentSchema.safeParse(body);

    if (!validation.success) {
      return apiError(
        validation.error.issues[0]?.message ??
          "Validation failed",
        400,
      );
    }

    const result = await bulkDeleteDepartments(
      validation.data.ids,
      session.id,
    );

    return apiSuccess(
      result,
      "Departments deleted successfully",
    );
  } catch (error) {
    console.error("BULK DELETE DEPARTMENTS ERROR:", error);

    return apiError(
      error instanceof Error
        ? error.message
        : "Bulk delete failed",
    );
  }
}