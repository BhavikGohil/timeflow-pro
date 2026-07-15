import { NextRequest } from "next/server";
import { TaskStatus } from "@prisma/client";

import { apiError, apiSuccess } from "@/lib/api-response";

import { updateTaskStatus } from "@/features/projects/board/services/update-task-status";

interface RouteContext {
  params: Promise<{
    taskId: string;
  }>;
}

interface UpdateTaskStatusBody {
  status: TaskStatus;
  displayOrder?: number;
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const { taskId } = await params;

    const body = (await request.json()) as UpdateTaskStatusBody;

    const task = await updateTaskStatus({
      taskId,
      status: body.status,
      displayOrder: body.displayOrder,
    });

    return apiSuccess(task);
  } catch (error) {
    console.error(error);

    return apiError("Unable to update task status");
  }
}
