import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";

import { getTaskComments } from "@/server/services/task-comments/get-task-comments";
import { createTaskComment } from "@/server/services/task-comments/create-task-comment";

import { commentSchema } from "@/features/task-comments/schemas/comment-schema";

interface RouteContext {
  params: Promise<{
    taskId: string;
  }>;
}

export async function GET(_: NextRequest, { params }: RouteContext) {
  try {
    const { taskId } = await params;

    const comments = await getTaskComments({
      taskId,
    });

    return apiSuccess(comments);
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
    );
  }
}

export async function POST(request: NextRequest, { params }: RouteContext) {
  try {
    const { taskId } = await params;

    const body = await request.json();

    const data = commentSchema.parse(body);

    // Replace with authenticated user later
    const userId = "TEMP_USER_ID";

    const comment = await createTaskComment({
      taskId,
      userId,
      comment: data.comment,
    });

    return apiSuccess(comment, "Comment added successfully.");
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
      400,
    );
  }
}
