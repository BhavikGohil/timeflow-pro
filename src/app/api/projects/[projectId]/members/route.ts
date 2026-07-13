import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";

import { getMembers } from "@/server/services/projects/members/get-members";
import { addMember } from "@/server/services/projects/members/add-member";

import { memberSchema } from "@/features/projects/members/schemas/member-schema";
import { authOptions } from "@/auth";
import { getServerSession } from "next-auth";

interface RouteContext {
  params: Promise<{
    projectId: string;
  }>;
}

export async function GET(request: NextRequest, { params }: RouteContext) {
  try {
    const { projectId } = await params;

    const members = await getMembers({
      projectId: projectId,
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
    const { projectId } = await params;

    const body = await request.json();

    const data = memberSchema.parse(body);
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return apiError("Unauthorized", 401);
    }
    const member = await addMember({
      projectId: projectId,
      userId: session.user.id,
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
