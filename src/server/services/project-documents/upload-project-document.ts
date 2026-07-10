import path from "path";

import { ProjectActivityType } from "@prisma/client";

import { saveFile } from "@/lib/file-storage/save-file";
import { prisma } from "@/lib/prisma";
import { createProjectActivity } from "../project-activities/create-project-activity";

interface Props {
  projectId: string;
  uploadedBy: string;
  file: File;
}

export async function uploadProjectDocument({
  projectId,
  uploadedBy,
  file,
}: Props) {
  const directory = path.join(
    process.cwd(),
    "public",
    "uploads",
    "projects",
    projectId,
    "documents",
  );

  const fileName = await saveFile({
    file,
    directory,
  });

  const fileUrl = `/uploads/projects/${projectId}/documents/${fileName}`;

  const document = await prisma.projectDocument.create({
    data: {
      projectId,
      uploadedBy,

      fileName,
      originalName: file.name,

      fileUrl,
      fileSize: file.size,
      mimeType: file.type,
    },
    include: {
      user: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          avatarUrl: true,
        },
      },
    },
  });

  await createProjectActivity({
    projectId,
    userId: uploadedBy,
    type: ProjectActivityType.DOCUMENT_UPLOADED,

    entityType: "PROJECT_DOCUMENT",
    entityId: document.id,

    title: `${file.name} uploaded`,
    description: `📄 ${file.name} uploaded`,
  });

  return document;
}
