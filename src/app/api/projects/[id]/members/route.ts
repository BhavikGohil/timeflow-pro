import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";

import { getMembers } from "@/server/services/project-members/get-members";
import { addMember } from "@/server/services/project-members/add-member";

import { memberSchema } from "@/features/projects-members/schemas/member-schema";

interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;

    const members = await getMembers({
      projectId: id,
    });

    return apiSuccess({
      items: members,
    });
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
    );
  }
}

export async function POST(request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;

    const body = await request.json();

    const data = memberSchema.parse(body);

    const member = await addMember({
      projectId: id,
      data,
    });

    return apiSuccess(member, "Member added successfully.");
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
      400,
    );
  }
}
