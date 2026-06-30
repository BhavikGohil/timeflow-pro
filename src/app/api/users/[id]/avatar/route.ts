import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";

import { uploadUserAvatar } from "@/server/services/users/upload-user-avatar";
import { uploadAvatarSchema } from "@/schemas/upload-avatar";
import { deleteUserAvatar } from "@/server/services/users/delete-user-avatar";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const formData = await request.formData();

    const file = formData.get("file");

    const validation = uploadAvatarSchema.safeParse({
      file,
    });

    if (!validation.success) {
      return apiError(validation.error.issues[0].message, 400);
    }

    const user = await uploadUserAvatar({
      userId: id,
      file: validation.data.file,
    });

    return apiSuccess(user, "Avatar updated successfully.");
  } catch (error) {
    console.error(error);

    return apiError("Failed to upload avatar.", 500);
  }
}

export async function DELETE(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  },
) {
  try {
    const { id } = await params;

    const user = await deleteUserAvatar(id);

    return apiSuccess(user, "Avatar removed successfully.");
  } catch (error) {
    console.error(error);

    return apiError("Failed to delete avatar.", 500);
  }
}
