import { NextRequest } from "next/server";
import { apiError, apiSuccess } from "@/lib/api-response";
import { taskCommentSchema } from "@/features/task-comments/schemas/task-comment-schema";
import { updateTaskComment } from "@/server/services/tasks/update-task-comment";
import { deleteTaskComment } from "@/server/services/tasks/delete-task-comment";
import { requireAdmin } from "@/lib/auth/require-admin";

interface RouteContext {
  params: Promise<{
    commentId: string;
  }>;
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const { commentId } = await params;

    const body = await request.json();

    const data = taskCommentSchema.parse(body);

    const auth = await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const currentUser = auth.currentUser;

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const userId = currentUser.id;

    const comment = await updateTaskComment({
      commentId,
      userId,
      comment: data.comment,
    });

    return apiSuccess(comment, "Comment updated successfully.");
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Failed to update comment",
      400,
    );
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  try {
    const { commentId } = await params;

    const auth = await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const currentUser = auth.currentUser;

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const userId = currentUser.id;

    await deleteTaskComment({
      commentId,
      userId,
    });

    return apiSuccess(null, "Comment deleted successfully.");
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Failed to delete comment",
      400,
    );
  }
}
