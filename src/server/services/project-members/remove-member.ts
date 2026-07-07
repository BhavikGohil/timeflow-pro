import { prisma } from "@/lib/prisma";

interface Props {
  projectId: string;

  memberId: string;
}

export async function removeMember({ projectId, memberId }: Props) {
  const member = await prisma.projectMember.findFirst({
    where: {
      id: memberId,
      projectId,
    },
  });

  if (!member) {
    throw new Error("Project member not found.");
  }

  await prisma.projectMember.delete({
    where: {
      id: memberId,
    },
  });

  return member;
}
