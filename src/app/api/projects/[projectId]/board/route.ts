import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";

import { getProjectBoard } from "@/features/projects/board/services/get-project-board";

interface RouteContext {
  params: Promise<{
    projectId: string;
  }>;
}

export async function GET(request: NextRequest, { params }: RouteContext) {
  try {
    const { projectId } = await params;

    const board = await getProjectBoard(projectId);

    return apiSuccess(board);
  } catch {
    return apiError("Unable to load project board");
  }
}
