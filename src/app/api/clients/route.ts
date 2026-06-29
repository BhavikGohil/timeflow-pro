import { apiError, apiSuccess } from "@/lib/api-response";
import { getClients } from "@/server/services/clients/get-clients";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const result = await getClients({
      page: Number(searchParams.get("page") ?? 1),

      limit: Number(searchParams.get("limit") ?? 10),

      search: searchParams.get("search") ?? undefined,

      deleted: searchParams.get("deleted") === "true",

      sortBy: searchParams.get("sortBy") ?? undefined,

      sortOrder:
        searchParams.get("sortOrder") === "asc"
          ? "asc"
          : "desc",
    });

    return apiSuccess(result);
  } catch (error) {
    return apiError(
      error instanceof Error
        ? error.message
        : "Something went wrong",
    );
  }
}