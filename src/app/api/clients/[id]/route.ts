import { NextRequest } from "next/server";
import { apiError, apiSuccess } from "@/lib/api-response";
import { getClient } from "@/server/services/clients/get-client";
import { updateClientSchema } from "@/features/clients/schemas/client-schema";
import { updateClient } from "@/server/services/clients/update-client";
import { deleteClient } from "@/server/services/clients/delete-client";
import { requireCurrentUser } from "@/lib/auth/require-current-user";

interface RouteContext {
  params: Promise<{
    id: string;
  }>;
}

export async function GET(request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;

    const client = await getClient(id);

    return apiSuccess(client);
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
    );
  }
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const currentUser = await requireCurrentUser();

    const { id } = await params;

    const body = await request.json();

    const data = updateClientSchema.parse(body);

    const client = await updateClient(id, data, currentUser.id);

    return apiSuccess(client, "Client updated successfully.");
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
    );
  }
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  try {
   const currentUser = await requireCurrentUser();

    const { id } = await params;

    await deleteClient(id, currentUser.id);

    return apiSuccess(null, "Client deleted successfully.");
  } catch (error) {
    return apiError(
      error instanceof Error ? error.message : "Something went wrong",
    );
  }
}
