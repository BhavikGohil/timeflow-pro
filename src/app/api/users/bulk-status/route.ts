import { apiError, apiSuccess } from "@/lib/api-response";
import { authorize } from "@/lib/auth/authorize";
import { permissions } from "@/lib/auth/permissions";
import { UserStatus } from "@prisma/client";
import { bulkUpdateUserStatus } from "@/server/services/users/bulk-update-user-status";
import { requireCurrentUser } from "@/lib/auth/require-current-user";

export async function POST(request: Request) {
  try {
    const currentUser = await requireCurrentUser();

    authorize(currentUser.role, permissions.users.update);

    const body = await request.json();

    const ids = body.ids as string[];

    const status = body.status as UserStatus;

    if (!Array.isArray(ids) || ids.length === 0) {
      return apiError("User ids are required", 400);
    }

    if (!Object.values(UserStatus).includes(status)) {
      return apiError("Invalid status", 400);
    }

    await bulkUpdateUserStatus(ids, status);

    return apiSuccess(null, `Users updated successfully`);
  } catch (error) {
    console.error(error);

    return apiError("Failed to update users");
  }
}
