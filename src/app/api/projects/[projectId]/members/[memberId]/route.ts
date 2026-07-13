import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";

import { updateAllocation } from "@/server/services/projects/members/update-allocation";
import { removeMember } from "@/server/services/projects/members/remove-member";

import { memberSchema } from "@/features/projects/members/schemas/member-schema";
import { authOptions } from "@/auth";
import { getServerSession } from "next-auth";

interface RouteContext {
  params: Promise<{
    projectId: string;
    memberId: string;
  }>;
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const { projectId, memberId } = await params;

    const body = await request.json();

    const data = memberSchema.partial().parse(body);

    if (data.allocationPercentage === undefined) {
      return apiError("Allocation percentage is required.", 400);
    }

    const member = await updateAllocation({
      projectId: projectId,
      memberId,
      allocationPercentage: data.allocationPercentage,
    });

    return apiSuccess(member, "Allocation updated successfully.");
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
      400,
    );
  }
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  try {
    const { projectId, memberId } = await params;
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return apiError("Unauthorized", 401);
    }
    const member = await removeMember({
      projectId: projectId,
      memberId,
      userId: session.user.id,
    });

    return apiSuccess(member, "Member removed successfully.");
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
    );
  }
}
