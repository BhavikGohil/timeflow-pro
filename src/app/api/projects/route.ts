import { NextRequest } from "next/server";
import { apiError, apiSuccess } from "@/lib/api-response";
import { createProject } from "@/server/services/projects/create-project";
import { createProjectSchema } from "@/features/projects/schemas/project.schema";
import { getProjects } from "@/server/services/projects/get-projects";
import { requireAdmin } from "@/lib/auth/require-admin";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const result = await getProjects({
      page: Number(searchParams.get("page") ?? 1),
      limit: Number(searchParams.get("limit") ?? 10),
      search: searchParams.get("search") ?? undefined,
      clientId: searchParams.get("clientId") ?? undefined,

      status:
        (searchParams.get("status") as
          | "ACTIVE"
          | "ON_HOLD"
          | "COMPLETED"
          | "ARCHIVED"
          | null) ?? undefined,

      deleted: searchParams.get("deleted") === "true",
      sortBy: searchParams.get("sortBy") ?? undefined,
      sortOrder: searchParams.get("sortOrder") === "asc" ? "asc" : "desc",
    });

    return apiSuccess(result);
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = createProjectSchema.parse(body);
    const auth = await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const currentUser = auth.currentUser;

    if (!currentUser) {
      return apiError("Unauthorized", 401);
    }

    const userId = currentUser.id;
    const project = await createProject({
      data,
      userId,
    });

    return apiSuccess(project, "Project created successfully.", 201);
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
      400,
    );
  }
}
