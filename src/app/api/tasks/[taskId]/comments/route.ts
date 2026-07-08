import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";

import { getTaskComments } from "@/server/services/tasks/get-task-comments";
import { createTaskComment } from "@/server/services/tasks/create-task-comment";

import { taskCommentSchema } from "@/features/tasks/schemas/task-comment-schema";
import { prisma } from "@/lib/prisma";

interface RouteContext {
  params: Promise<{
    taskId: string;
  }>;
}

export async function GET(request: NextRequest, { params }: RouteContext) {
  try {
    const { taskId } = await params;

    const comments = await getTaskComments({
      taskId,
    });

    return apiSuccess(comments);
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Failed to load comments",
      400,
    );
  }
}

export async function POST(request: NextRequest, { params }: RouteContext) {
  try {
    const { taskId } = await params;

    const body = await request.json();

    const data = taskCommentSchema.parse(body);

    // TODO:
    // Replace with authenticated user's id
    const user = await prisma.user.findFirst({
      where: {
        deletedAt: null,
      },
      select: {
        id: true,
      },
    });

    if (!user) {
      throw new Error("No user found.");
    }

    const userId = user.id;

    const comment = await createTaskComment({
      taskId,
      userId,
      comment: data.comment,
    });

    return apiSuccess(comment, "Comment added successfully.");
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Failed to add comment",
      400,
    );
  }
}
