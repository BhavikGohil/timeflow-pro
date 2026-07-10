import { ProjectActivityType } from "@prisma/client";

import { deleteFile } from "@/lib/file-storage/delete-file";
import { prisma } from "@/lib/prisma";
import { createProjectActivity } from "../project-activities/create-project-activity";

interface Props {
  projectId: string;
  documentId: string;
  deletedBy: string;
}

export async function deleteProjectDocument({
  projectId,
  documentId,
  deletedBy,
}: Props) {
  const document = await prisma.projectDocument.findFirst({
    where: {
      id: documentId,
      projectId,
      deletedAt: null,
    },
  });

  if (!document) {
    throw new Error("Document not found.");
  }

  await deleteFile(document.fileUrl);

  await prisma.projectDocument.update({
    where: {
      id: document.id,
    },
    data: {
      deletedAt: new Date(),
    },
  });

  await createProjectActivity({
    projectId,
    userId: deletedBy,
    type: ProjectActivityType.DOCUMENT_DELETED,

    entityType: "PROJECT_DOCUMENT",
    entityId: document.id,

    title: `${document.originalName} deleted`,
    description: `📄 ${document.originalName} deleted`,
  });

  return {
    success: true,
  };
}