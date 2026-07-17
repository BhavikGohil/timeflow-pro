import { NextResponse } from "next/server";

import { getProjectBoard } from "@/server/services/projects/board/get-project-board";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;

    const board = await getProjectBoard(id);

    return NextResponse.json({
      success: true,
      message: "Success",
      data: board,
    });
  } catch (error) {
    console.error("PROJECT BOARD ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to load project board",
      },
      { status: 500 },
    );
  }
}