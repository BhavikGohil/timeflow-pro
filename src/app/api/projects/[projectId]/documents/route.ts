import { NextRequest } from "next/server";
import { apiError, apiSuccess } from "@/lib/api-response";
import { getProjectDocuments } from "@/server/services/projects/documents/get-project-documents";
import { uploadProjectDocument } from "@/server/services/projects/documents/upload-project-document";
import { requireAdmin } from "@/lib/auth/require-admin";

interface RouteContext {
  params: Promise<{
    projectId: string;
  }>;
}

export async function GET(_: NextRequest, { params }: RouteContext) {
  try {
    const { projectId } = await params;

    const documents = await getProjectDocuments({
      projectId,
    });

    return apiSuccess(documents);
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
    );
  }
}

export async function POST(request: NextRequest, { params }: RouteContext) {
  try {
    const { projectId } = await params;

    const auth = await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const currentUser = auth.currentUser;

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const formData = await request.formData();

    const file = formData.get("file");

    if (!(file instanceof File)) {
      return apiError("File is required.", 400);
    }

    const document = await uploadProjectDocument({
      projectId,
      uploadedBy: currentUser.id,
      file,
    });

    return apiSuccess(document);
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
    );
  }
}
