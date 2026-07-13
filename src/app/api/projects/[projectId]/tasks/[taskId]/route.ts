import { NextRequest } from "next/server";
import { getServerSession } from "next-auth";

import { apiError, apiSuccess } from "@/lib/api-response";
import { updateTask } from "@/server/services/tasks/update-task";
import { deleteTask } from "@/server/services/tasks/delete-task";
import { taskSchema } from "@/features/tasks/schemas/task-schema";
import { getTask } from "@/server/services/projects/tasks/get-task";
import { authOptions } from "@/auth";

interface RouteContext {
  params: Promise<{
    projectId: string;
    taskId: string;
  }>;
}

export async function GET(request: NextRequest, { params }: RouteContext) {
  try {
    const { projectId, taskId } = await params;

    const task = await getTask({
      projectId,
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
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return apiError("Unauthorized", 401);
    }
    const task = await updateTask({
      taskId,
      userId: session.user.id,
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

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return apiError("Unauthorized", 401);
    }

    const { taskId } = await params;

    await deleteTask({
      taskId,
      userId: session.user.id,
    });

    return apiSuccess(null, "Task deleted successfully.");
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
      400,
    );
  }
}
