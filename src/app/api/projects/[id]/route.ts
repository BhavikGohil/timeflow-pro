import { NextRequest } from "next/server";

import {
  apiError,
  apiSuccess,
} from "@/lib/api-response";

import { getProject } from "@/server/services/projects/get-project";
import { updateProject } from "@/server/services/projects/update-project";
import { archiveProject } from "@/server/services/projects/archive-project";
import { restoreProject } from "@/server/services/projects/restore-project";

import { updateProjectSchema } from "@/features/projects/schemas/project.schema";

interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(
  request: NextRequest,
  { params }: RouteContext,
) {
  try {
    const { id } = await params;

    const project = await getProject({
      id,
    });

    return apiSuccess(project);
  } catch (error) {
    return apiError(
      error instanceof Error
        ? error.message
        : "Something went wrong",
      404,
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: RouteContext,
) {
  try {
    const { id } = await params;

    const body = await request.json();

    const data =
      updateProjectSchema.parse(body);

    /**
     * Replace with auth user
     */
    const userId = "system";

    const project =
      await updateProject({
        id,
        data,
        userId,
      });

    return apiSuccess(
      project,
      "Project updated successfully.",
    );
  } catch (error) {
    return apiError(
      error instanceof Error
        ? error.message
        : "Something went wrong",
      400,
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: RouteContext,
) {
  try {
    const { id } = await params;

    /**
     * Replace with auth user
     */
    const userId = "system";

    const project =
      await archiveProject({
        id,
        userId,
      });

    return apiSuccess(
      project,
      "Project archived successfully.",
    );
  } catch (error) {
    return apiError(
      error instanceof Error
        ? error.message
        : "Something went wrong",
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: RouteContext,
) {
  try {
    const { id } = await params;

    /**
     * Replace with auth user
     */
    const userId = "system";

    const project =
      await restoreProject({
        id,
        userId,
      });

    return apiSuccess(
      project,
      "Project restored successfully.",
    );
  } catch (error) {
    return apiError(
      error instanceof Error
        ? error.message
        : "Something went wrong",
    );
  }
}