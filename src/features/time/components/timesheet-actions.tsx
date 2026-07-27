"use client";

import { Button } from "@/components/ui/button";

import type { PendingTimesheet } from "../types/pending-timesheet.type";
import { ApproveTimesheetDialog } from "./approve-timesheet-dialog";
import { RejectTimesheetDialog } from "./reject-timesheet-dialog";

interface Props {
  entry: PendingTimesheet;
}

export function TimesheetActions({ entry }: Props) {
  if (entry.approvalStatus !== "PENDING") {
    return null;
  }

  return (
    <div className="flex gap-2">
      <ApproveTimesheetDialog id={entry.id}>
        <Button size="sm">Approve</Button>
      </ApproveTimesheetDialog>

      <RejectTimesheetDialog id={entry.id}>
        <Button size="sm" variant="destructive">
          Reject
        </Button>
      </RejectTimesheetDialog>
    </div>
  );
}
