import path from "path";

import { prisma } from "@/lib/prisma";
import { saveFile } from "@/lib/file-storage/save-file";

interface Props {
  taskId: string;
  file: File;
}

export async function uploadTaskAttachment({
  taskId,
  file,
}: Props) {
  const directory = path.join(
    process.cwd(),
    "public",
    "uploads",
    "tasks",
    taskId,
  );

  const fileName = await saveFile({
    file,
    directory,
  });

  return prisma.taskAttachment.create({
    data: {
      taskId,
      fileName,
      fileUrl: `/uploads/tasks/${taskId}/${fileName}`,
      fileSize: file.size,
    },
  });
}