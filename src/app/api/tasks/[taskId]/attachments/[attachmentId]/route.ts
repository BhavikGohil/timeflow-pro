import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";

import { deleteTaskAttachment } from "@/server/services/tasks/delete-task-attachment";

interface RouteContext {
  params: Promise<{
    attachmentId: string;
  }>;
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  try {
    const { attachmentId } = await params;

    await deleteTaskAttachment({
      attachmentId,
    });

    return apiSuccess(null, "Attachment deleted successfully.");
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Delete failed",
      400,
    );
  }
}
