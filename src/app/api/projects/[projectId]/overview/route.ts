import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";

import { getProjectOverview } from "@/features/projects/overview/services/get-project-overview";

interface RouteContext {
  params: Promise<{
    projectId: string;
  }>;
}

export async function GET(request: NextRequest, { params }: RouteContext) {
  try {
    const { projectId } = await params;

    const overview = await getProjectOverview(projectId);

    if (!overview) {
      return apiError("Project not found", 404);
    }

    return apiSuccess(overview);
  } catch (error) {
    console.error(error);

    return apiError("Unable to load project overview");
  }
}
