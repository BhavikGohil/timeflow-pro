import { NextRequest } from "next/server";
import { z } from "zod";
import { apiError, apiSuccess } from "@/lib/api-response";
import { bulkDeleteClients } from "@/server/services/clients/bulk-delete-clients";
import { requireCurrentUser } from "@/lib/auth/require-current-user";

const schema = z.object({
  ids: z.array(z.string()).min(1),
});

export async function POST(request: NextRequest) {
  try {
    const currentUser = await requireCurrentUser();

    const body = await request.json();

    const { ids } = schema.parse(body);

    const result = await bulkDeleteClients({
      ids,
      userId: currentUser.id,
    });

    return apiSuccess(result, "Clients deleted successfully.");
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
    );
  }
}
