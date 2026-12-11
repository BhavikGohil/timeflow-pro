import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          message: "Unauthorized",
        },
        {
          status: 401,
        },
      );
    }

    const projects = await prisma.project.findMany({
      where: {
        members: {
          some: {
            userId: session.user.id,
          },
        },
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
      data: projects,
    });
  } catch (error) {
    console.error("GET /api/time/projects error:", error);

    return NextResponse.json(
      {
        message: "Failed to fetch projects",
      },
      {
        status: 500,
      },
    );
  }
}
