import { NextRequest } from "next/server";


import { apiError, apiSuccess } from "@/lib/api-response";

import { createTask } from "@/server/services/tasks/create-task";
import { getTasks } from "@/server/services/tasks/get-tasks";

import { taskSchema } from "@/features/tasks/schemas/task-schema";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

interface RouteContext {
  params: Promise<{
    projectId: string;
  }>;
}

export async function GET(
  _request: NextRequest,
  { params }: RouteContext,
) {
  try {
    const { projectId } = await params;

    const tasks = await getTasks({
      projectId: projectId,
    });

    return apiSuccess(tasks);
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
      500,
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: RouteContext,
) {
  try {
     const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return apiError("Unauthorized", 401);
    }

    const { projectId } = await params;

    const body = await request.json();

    const data = taskSchema.parse(body);

    const task = await createTask({
      projectId: projectId,
      userId: session.user.id,
      data,
    });

    return apiSuccess(task, "Task created successfully.");
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
      400,
    );
  }
}