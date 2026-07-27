import { apiError, apiSuccess } from "@/lib/api-response";
import { userSchema } from "@/features/users/schemas/user.schema";
import { getUser } from "../get-user";
import { updateUser } from "../update-user";
import { deleteUser } from "../delete-user";
import { requireAdmin } from "@/lib/auth/require-admin";

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;

    const user = await getUser(id);

    if (!user) {
      return apiError("User not found", 404);
    }

    return apiSuccess(user);
  } catch (error) {
    console.error(error);

    return apiError("Failed to fetch user");
  }
}

export async function PATCH(request: Request, { params }: RouteParams) {
  try {
    const auth = await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const currentUser = auth.currentUser;

    if (!currentUser || currentUser.role !== "ADMIN") {
      return apiError("Unauthorized", 403);
    }

    const { id } = await params;

    const body = await request.json();

    const validation = userSchema.safeParse(body);

    if (!validation.success) {
      return apiError(validation.error.issues[0].message, 400);
    }

    const user = await updateUser(id, validation.data, currentUser.id);

    return apiSuccess(user, "User updated");
  } catch (error) {
    console.error(error);

    return apiError("Failed to update user");
  }
}

export async function DELETE(request: Request, { params }: RouteParams) {
  try {
    const auth = await requireAdmin();

    if (auth.error) {
      return auth.error;
    }

    const currentUser = auth.currentUser;

    if (!currentUser || currentUser.role !== "ADMIN") {
      return apiError("Unauthorized", 403);
    }

    const { id } = await params;

    await deleteUser(id, currentUser.id);

    return apiSuccess(null, "User deleted");
  } catch (error) {
    console.error(error);

    return apiError("Failed to delete user");
  }
}
