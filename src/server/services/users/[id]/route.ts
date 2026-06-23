import {
  apiError,
  apiSuccess,
} from "@/lib/api-response";

import { userSchema } from "@/features/users/schemas/user.schema";
import { getUser } from "../get-user";
import { updateUser } from "../update-user";
import { deleteUser } from "../delete-user";


// Replace later with Auth.js
const getCurrentUser = async () => {
  return {
    id: "admin-user-id",
    role: "ADMIN",
  };
};

interface RouteParams {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(
  request: Request,
  { params }: RouteParams,
) {
  try {
    const { id } =
      await params;

    const user =
      await getUser(id);

    if (!user) {
      return apiError(
        "User not found",
        404,
      );
    }

    return apiSuccess(user);
  } catch (error) {
    console.error(error);

    return apiError(
      "Failed to fetch user",
    );
  }
}

export async function PATCH(
  request: Request,
  { params }: RouteParams,
) {
  try {
    const session =
      await getCurrentUser();

    if (
      session.role !== "ADMIN"
    ) {
      return apiError(
        "Unauthorized",
        403,
      );
    }

    const { id } =
      await params;

    const body =
      await request.json();

    const validation =
      userSchema.safeParse(body);

    if (!validation.success) {
      return apiError(
        validation.error.issues[0]
          .message,
        400,
      );
    }

    const user =
      await updateUser(
        id,
        validation.data,
        session.id,
      );

    return apiSuccess(
      user,
      "User updated",
    );
  } catch (error) {
    console.error(error);

    return apiError(
      "Failed to update user",
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: RouteParams,
) {
  try {
    const session =
      await getCurrentUser();

    if (
      session.role !== "ADMIN"
    ) {
      return apiError(
        "Unauthorized",
        403,
      );
    }

    const { id } =
      await params;

    await deleteUser(id);

    return apiSuccess(
      null,
      "User deleted",
    );
  } catch (error) {
    console.error(error);

    return apiError(
      "Failed to delete user",
    );
  }
}