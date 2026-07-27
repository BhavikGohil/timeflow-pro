import { updateDepartmentSchema } from "@/features/departments/schemas/department.schema";
import { apiError, apiSuccess } from "@/lib/api-response";

import { authorize } from "@/lib/auth/authorize";
import { permissions } from "@/lib/auth/permissions";
import { requireCurrentUser } from "@/lib/auth/require-current-user";
import { deleteDepartment } from "@/server/services/departments/delete-department";

import { getDepartment } from "@/server/services/departments/get-department";
import { updateDepartment } from "@/server/services/departments/update-department";

interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(request: Request, { params }: RouteContext) {
  try {

    const currentUser = await requireCurrentUser();

    authorize(currentUser.role, permissions.departments.view);

    const { id } = await params;

    const department = await getDepartment(id);

    return apiSuccess(department);
  } catch (error) {
    console.error(error);

    return apiError(
      error instanceof Error ? error.message : "Failed to fetch department",
    );
  }
}

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const currentUser = await requireCurrentUser();

    authorize(currentUser.role, permissions.departments.update);

    const { id } = await params;

    const body = await request.json();

    const validation = updateDepartmentSchema.safeParse(body);

    if (!validation.success) {
      return apiError(
        validation.error.issues[0]?.message ?? "Validation failed",
        400,
      );
    }

    const department = await updateDepartment(id, validation.data, currentUser.id);

    return apiSuccess(department, "Department updated successfully");
  } catch (error) {
    console.error("UPDATE DEPARTMENT ERROR:", error);

    return apiError(
      error instanceof Error ? error.message : "Failed to update department",
    );
  }
}

export async function DELETE(request: Request, { params }: RouteContext) {
  try {
   const currentUser = await requireCurrentUser();

    authorize(currentUser.role, permissions.departments.delete);

    const { id } = await params;

    await deleteDepartment(id, currentUser.id);

    return apiSuccess(null, "Department deleted successfully");
  } catch (error) {
    console.error("DELETE DEPARTMENT ERROR:", error);

    return apiError(
      error instanceof Error ? error.message : "Failed to delete department",
    );
  }
}
