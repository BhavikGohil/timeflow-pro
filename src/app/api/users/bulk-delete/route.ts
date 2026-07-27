import { apiError, apiSuccess } from "@/lib/api-response";

import { authorize } from "@/lib/auth/authorize";
import { permissions } from "@/lib/auth/permissions";
import { requireCurrentUser } from "@/lib/auth/require-current-user";

import { bulkDeleteUsers } from "@/server/services/users/bulk-delete-users";

export async function POST(request: Request) {
  try {
    const currentUser = await requireCurrentUser();

    authorize(currentUser.role, permissions.users.delete);

    const body = await request.json();

    const ids = body.ids;

    if (!Array.isArray(ids) || ids.length === 0) {
      return apiError("User ids are required", 400);
    }

    await bulkDeleteUsers(ids);

    return apiSuccess(null, "Users deleted successfully");
  } catch (error) {
    console.error(error);

    return apiError("Failed to delete users");
  }
}
