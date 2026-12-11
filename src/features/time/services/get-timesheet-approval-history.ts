import { api } from "@/lib/api";

import type { ApiResponse } from "@/types/api-response";

import type { TimesheetApprovalHistory } from "@/server/services/time/get-timesheet-approval-history";

export async function getTimesheetApprovalHistory(
  id: string,
): Promise<TimesheetApprovalHistory> {
  const response = await api.get<ApiResponse<TimesheetApprovalHistory>>(
    `/time/approvals/${id}/history`,
  );

  if (!response.data.success) {
    throw new Error(response.data.message);
  }

  return response.data.data;
}
