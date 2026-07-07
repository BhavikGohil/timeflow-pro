import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";

import { updateAllocation } from "@/server/services/project-members/update-allocation";
import { removeMember } from "@/server/services/project-members/remove-member";

import { memberSchema } from "@/features/projects-members/schemas/member-schema";

interface RouteContext {
  params: Promise<{
    id: string;
    memberId: string;
  }>;
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const { id, memberId } = await params;

    const body = await request.json();

    const data = memberSchema.partial().parse(body);

    if (data.allocationPercentage === undefined) {
      return apiError("Allocation percentage is required.", 400);
    }

    const member = await updateAllocation({
      projectId: id,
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
    const { id, memberId } = await params;

    const member = await removeMember({
      projectId: id,
      memberId,
    });

    return apiSuccess(member, "Member removed successfully.");
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
    );
  }
}
