import { NextRequest, NextResponse } from "next/server";
import { TaskStatus } from "@prisma/client";
import { updateTaskStatus } from "@/server/services/tasks/update-task-status";

interface RouteContext {
  params: Promise<{
    taskId: string;
  }>;
}

export async function PATCH(
  request: NextRequest,
  { params }: RouteContext,
) {
  try {
    const { taskId } = await params;

    const body = await request.json();

    const result = await updateTaskStatus({
      taskId,
      status: body.status as TaskStatus,
      displayOrder: body.displayOrder,
    });

    return NextResponse.json({
      success: true,
      message: "Task updated successfully",
      data: result,
    });
  } catch (error) {
    console.error("UPDATE TASK STATUS ERROR", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to update task status",
      },
      {
        status: 500,
      },
    );
  }
}