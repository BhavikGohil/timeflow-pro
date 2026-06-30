import { NextResponse } from "next/server";

import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";
import { recordLogout } from "@/server/services/auth/record-logout";

export async function POST() {
  const session = await getServerSession(authOptions);

  if (session?.user?.id) {
    await recordLogout(session.user.id);
  }

  return NextResponse.json({
    success: true,
  });
}