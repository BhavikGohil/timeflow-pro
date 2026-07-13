import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";
import { getCurrentUser } from "@/lib/auth/get-current-user";

import { deleteProjectDocument } from "@/server/services/projects/documents/delete-project-document";

interface RouteContext {
  params: Promise<{
    projectId: string;
    documentId: string;
  }>;
}

export async function DELETE(_: NextRequest, { params }: RouteContext) {
  try {
    const { projectId, documentId } = await params;

    const currentUser = await getCurrentUser();

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    await deleteProjectDocument({
      projectId,
      documentId,
      deletedBy: currentUser.id,
    });

    return apiSuccess({
      success: true,
    });
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
    );
  }
}
