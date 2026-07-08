import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";
import { getTaskChecklists } from "@/features/tasks/services/get-task-checklists";
import { createTaskChecklist } from "@/features/tasks/services/create-task-checklist";

interface RouteContext {
  params: Promise<{
    taskId: string;
  }>;
}

export async function GET(request: NextRequest, { params }: RouteContext) {
  try {
    const { taskId } = await params;

    const items = await getTaskChecklists(taskId);

    return apiSuccess(items);
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Failed to load checklist",
      400,
    );
  }
}

export async function POST(request: NextRequest, { params }: RouteContext) {
  try {
    const { taskId } = await params;

    const body = await request.json();

    const item = await createTaskChecklist({
      taskId,
      title: body.title,
    });

    return apiSuccess(item, "Checklist item created.");
  } catch (error) {
    return apiError(
      error instanceof Error
        ? error.message
        : "Failed to create checklist item",
      400,
    );
  }
}
