import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";

import { updateTaskChecklist } from "@/server/services/task-checklists/update-task-checklist";
import { deleteTaskChecklist } from "@/server/services/task-checklists/delete-task-checklist";
import { updateTaskChecklistSchema } from "@/features/tasks/schemas/task-checklist-update-schema";

interface RouteContext {
  params: Promise<{
    checklistId: string;
  }>;
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const { checklistId } = await params;

    const body = await request.json();

    const data = updateTaskChecklistSchema.parse(body);

    const checklist = await updateTaskChecklist({
      checklistId,
      ...data,
    });

    return apiSuccess(checklist, "Checklist updated successfully.");
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
      400,
    );
  }
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  try {
    const { checklistId } = await params;

    await deleteTaskChecklist({
      checklistId,
    });

    return apiSuccess(null, "Checklist deleted successfully.");
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
      400,
    );
  }
}
