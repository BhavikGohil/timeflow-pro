import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

interface Props {
  ids: string[];
  reason: string;
}

export async function bulkRejectTimesheets({
  ids,
  reason,
}: Props): Promise<number> {
  const response = await api.patch<
    ApiResponse<{
      count: number;
    }>
  >("/time/approvals/bulk-reject", {
    ids,
    reason,
  });

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data.count;
}
