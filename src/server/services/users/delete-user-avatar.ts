import path from "path";

import { prisma } from "@/lib/prisma";

import { deleteFile } from "@/lib/file-storage/delete-file";

export async function deleteUserAvatar(
  userId: string,
) {
  const user =
    await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

  if (!user) {
    throw new Error(
      "User not found.",
    );
  }

  if (user.avatarFileName) {
    await deleteFile(
      path.join(
        process.cwd(),
        "public",
        "uploads",
        "users",
        "avatars",
        user.avatarFileName,
      ),
    );
  }

  return prisma.user.update({
    where: {
      id: userId,
    },
    data: {
      avatarUrl: null,
      avatarFileName: null,
    },
  });
}