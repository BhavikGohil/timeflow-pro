import { api } from "@/lib/api";

export interface TimesheetSummary {
  totalEntries: number;
  totalHours: number;
  billableHours: number;
  pendingApprovals: number;
}

export async function getTimesheetSummary() {
  const { data } = await api.get<{
    data: TimesheetSummary;
  }>("/time/timesheet-summary");

  return data.data;
}
