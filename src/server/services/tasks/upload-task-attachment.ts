// import { ProjectActivityType } from "@prisma/client";

// import { prisma } from "@/lib/prisma";

// import { createProjectActivity } from "@/server/services/projects/activities/create-project-activity";

// interface Props {
//   taskId: string;
//   userId: string;
//   fileName: string;
//   fileUrl: string;
//   fileSize?: number;
// }

// export async function uploadTaskAttachment({
//   taskId,
//   userId,
//   fileName,
//   fileUrl,
//   fileSize,
// }: Props) {
//   return prisma.$transaction(async (tx) => {
//     const task = await tx.task.findUnique({
//       where: {
//         id: taskId,
//       },
//       select: {
//         id: true,
//         name: true,
//         projectId: true,
//       },
//     });

//     if (!task) {
//       throw new Error("Task not found.");
//     }

//     const attachment = await tx.taskAttachment.create({
//       data: {
//         taskId,
//         uploadedById: userId,
//         fileName,
//         fileUrl,
//         fileSize,
//       },
//     });

//     await createProjectActivity(
//       {
//         projectId: task.projectId,
//         userId,
//         type: ProjectActivityType.TASK_UPDATED,
//         entityType: "ATTACHMENT",
//         entityId: attachment.id,
//         title: "Attachment uploaded",
//         description: `"${fileName}" uploaded to "${task.name}"`,
//         metadata: {
//           taskId,
//           attachmentId: attachment.id,
//         },
//       },
//       tx,
//     );

//     return attachment;
//   });
// }
import path from "path";

import { saveFile } from "@/lib/file-storage/save-file";
import { prisma } from "@/lib/prisma";

interface Props {
  taskId: string;
  file: File;
}

export async function uploadTaskAttachment({ taskId, file }: Props) {
  const task = await prisma.task.findUnique({
    where: {
      id: taskId,
    },
    select: {
      id: true,
    },
  });

  if (!task) {
    throw new Error("Task not found.");
  }

  const directory = path.join(
    process.cwd(),
    "public",
    "uploads",
    "tasks",
    taskId,
    "attachments",
  );

  const fileName = await saveFile({
    file,
    directory,
  });

  const fileUrl = `/uploads/tasks/${taskId}/attachments/${fileName}`;

  return prisma.taskAttachment.create({
    data: {
      taskId,

      fileName,
      fileUrl,
      fileSize: file.size,
    },
    include: {
      uploadedBy: {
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
}
