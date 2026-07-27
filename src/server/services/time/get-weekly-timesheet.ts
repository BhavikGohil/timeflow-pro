import { prisma } from "@/lib/prisma";

interface Props {
  userId: string;
}

export async function getWeeklyTimesheet({ userId }: Props) {
  const now = new Date();

  const start = new Date(now);
  start.setDate(now.getDate() - now.getDay());
  start.setHours(0, 0, 0, 0);

  const end = new Date(start);
  end.setDate(start.getDate() + 7);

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
