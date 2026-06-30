import { prisma } from "@/lib/prisma";

interface RecordLoginParams {
  userId: string;
  ipAddress?: string | null;
  browser?: string | null;
  device?: string | null;
  country?: string | null;
}

export async function recordLogin({
  userId,
  ipAddress,
  browser,
  device,
  country,
}: RecordLoginParams) {
  return prisma.userLoginHistory.create({
    data: {
      userId,
      ipAddress,
      browser,
      device,
      country,
    },
  });
}
