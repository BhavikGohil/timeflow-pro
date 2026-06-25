import { api } from "@/lib/api";

import { UserStatus } from "@prisma/client";

interface Payload {
  ids: string[];

  status: UserStatus;
}

export async function bulkUpdateUserStatus(
  payload: Payload,
) {
  const response =
    await api.post(
      "/users/bulk-status",
      payload,
    );

  if (!response.data.success) {
    throw new Error(
      response.data.message,
    );
  }

  return response.data.data;
}