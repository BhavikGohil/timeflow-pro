import { NextRequest } from "next/server";

import { apiError, apiSuccess } from "@/lib/api-response";

import { getUserLoginHistory } from "@/server/services/users/get-user-login-history";

export async function GET(
  request: NextRequest,
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  },
) {
  try {
    const { id } = await params;

    const history =
      await getUserLoginHistory({
        userId: id,
      });

    return apiSuccess(history);
  } catch (error) {
    console.error(error);

    return apiError(
      "Failed to fetch login history.",
      500,
    );
  }
}