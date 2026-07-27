import { prisma } from "@/lib/prisma";

interface Props {
  userId: string;
  month: number;
  year: number;
}

export async function getMonthlyTimesheet({ userId, month, year }: Props) {
  const start = new Date(year, month - 1, 1);

  const end = new Date(year, month, 1);

  return prisma.timeEntry.findMany({
    where: {
      userId,
      startTime: {
        gte: start,
        lt: end,
      },
    },
    include: {
      project: true,
      task: true,
    },
    orderBy: {
      startTime: "desc",
    },
  });
}
