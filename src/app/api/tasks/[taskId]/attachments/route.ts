import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";

import { uploadTaskAttachment } from "@/server/services/tasks/upload-task-attachment";
import { getTaskAttachments } from "@/server/services/tasks/get-task-attachments";

interface RouteContext {
  params: Promise<{
    taskId: string;
  }>;
}

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

export async function GET(request: NextRequest, { params }: RouteContext) {
  try {
    const { taskId } = await params;

    const attachments = await getTaskAttachments(taskId);

    return apiSuccess(attachments);
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Failed to load attachments",
      400,
    );
  }
}

export async function POST(request: NextRequest, { params }: RouteContext) {
  try {
    const { taskId } = await params;

    const formData = await request.formData();

    const file = formData.get("file");

    if (!(file instanceof File)) {
      return apiError("File is required.", 400);
    }

    if (file.size > MAX_FILE_SIZE) {
      return apiError("Maximum file size is 10 MB.", 400);
    }

    const attachment = await uploadTaskAttachment({
      taskId,
      file,
    });

    return apiSuccess(attachment, "Attachment uploaded successfully.");
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Upload failed",
      400,
    );
  }
}