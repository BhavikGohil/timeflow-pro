import { deleteFile } from "@/lib/file-storage/delete-file";
import { prisma } from "@/lib/prisma";



interface Props {
  attachmentId: string;
}

export async function deleteTaskAttachment({ attachmentId }: Props) {
  const attachment = await prisma.taskAttachment.findUnique({
    where: {
      id: attachmentId,
    },
  });

  if (!attachment) {
    throw new Error("Attachment not found.");
  }

  await deleteFile(attachment.fileUrl);

  return prisma.taskAttachment.update({
    where: {
      id: attachmentId,
    },

    data: {
      deletedAt: new Date(),
    },
  });
}
