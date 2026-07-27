import { NextRequest } from "next/server";
import { apiError, apiSuccess } from "@/lib/api-response";
import { deleteProjectDocument } from "@/server/services/projects/documents/delete-project-document";
import { requireAdmin } from "@/lib/auth/require-admin";

interface RouteContext {
  params: Promise<{
    projectId: string;
    documentId: string;
  }>;
}

export async function DELETE(_: NextRequest, { params }: RouteContext) {
  try {
    const { projectId, documentId } = await params;

    const auth = await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const currentUser = auth.currentUser;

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
