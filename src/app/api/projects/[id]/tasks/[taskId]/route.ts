import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";

import { updateTask } from "@/server/services/tasks/update-task";
import { deleteTask } from "@/server/services/tasks/delete-task";
import { taskSchema } from "@/features/tasks/schemas/task-schema";
import { getTask } from "@/server/services/project-tasks/get-task";

interface RouteContext {
  params: Promise<{
    id: string;
    taskId: string;
  }>;
}

export async function GET(request: NextRequest, { params }: RouteContext) {
  try {
    const { id, taskId } = await params;

    const task = await getTask({
      projectId: id,
      taskId,
    });

    return apiSuccess(task);
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
      404,
    );
  }
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const { taskId } = await params;

    const body = await request.json();

    const data = taskSchema.partial().parse(body);

    const task = await updateTask({
      taskId,
      data,
    });

    return apiSuccess(task, "Task updated successfully.");
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
      400,
    );
  }
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  try {
    const { taskId } = await params;

    await deleteTask({
      taskId,
    });

    return apiSuccess(null, "Task deleted successfully.");
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
      400,
    );
  }
}
