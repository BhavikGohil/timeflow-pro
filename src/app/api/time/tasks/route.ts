import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const projectId = searchParams.get("projectId");

  if (!projectId) {
    return NextResponse.json({
      data: [],
    });
  }

  const tasks = await prisma.task.findMany({
    where: {
      projectId,
      deletedAt: null,
    },

    select: {
      id: true,
      name: true,
    },

    orderBy: {
      name: "asc",
    },
  });

  return NextResponse.json({
    data: tasks,
  });
}
