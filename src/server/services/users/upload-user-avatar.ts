// import { promises as fs } from "fs";
import path from "path";

import { prisma } from "@/lib/prisma";
import { saveFile } from "@/lib/file-storage/save-file";
import { deleteFile } from "@/lib/file-storage/delete-file";

interface UploadUserAvatarParams {
  userId: string;
  file: File;
}

export async function uploadUserAvatar({
  userId,
  file,
}: UploadUserAvatarParams) {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });

  if (!user) {
    throw new Error("User not found.");
  }

  const uploadDirectory = path.join(
    process.cwd(),
    "public",
    "uploads",
    "users",
    "avatars",
  );

  const fileName = await saveFile({
    file,
    directory: uploadDirectory,
  });

  const avatarUrl = `/uploads/users/avatars/${fileName}`;

if (user.avatarUrl) {
  const oldFileName = path.basename(user.avatarUrl);

  await deleteFile(path.join(uploadDirectory, oldFileName));
}

const updatedUser = await prisma.user.update({
  where: {
    id: userId,
  },
  data: {
    avatarUrl,
  },
});

  // Optional: Activity Log
  /*
  await prisma.activityLog.create({
    data: {
      action: "USER_AVATAR_UPDATED",
      entity: "User",
      entityId: user.id,
      description: "Updated profile picture",
      userId,
    },
  });
  */

  return updatedUser;
}
