import { TimeApprovalStatus, TimeEntryStatus } from "@prisma/client";

export interface TimeEntry {
  id: string;

  startTime: Date;
  endTime: Date | null;

  durationSeconds: number;

  status: TimeEntryStatus;
  approvalStatus?: TimeApprovalStatus;

  description?: string | null;

  billable: boolean;

  projectId: string;
  projectName: string;

  taskId: string | null;
  taskName: string | null;

  hourlyRate?: number | null;
}
