"use client";

import { Button } from "@/components/ui/button";

import { ApproveTimesheetDialog } from "./approve-timesheet-dialog";
import { RejectTimesheetDialog } from "./reject-timesheet-dialog";
import { UnlockTimesheetDialog } from "./unlock-timesheet-dialog";

interface Props {
  entry: {
    id: string;
    approved: boolean;
  };
}

export function ApprovalActions({ entry }: Props) {
  if (entry.approved) {
    return (
      <UnlockTimesheetDialog id={entry.id}>
        <Button size="sm" variant="outline">
          Unlock
        </Button>
      </UnlockTimesheetDialog>
    );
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
