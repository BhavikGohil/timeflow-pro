"use client";

import { Check, X } from "lucide-react";

import { Button } from "@/components/ui/button";

import { ApproveTimesheetDialog } from "./approve-timesheet-dialog";
import { RejectTimesheetDialog } from "./reject-timesheet-dialog";

interface Props {
  id: string;
  disabled?: boolean;
}

export function TimesheetApprovalActions({ id, disabled = false }: Props) {
  return (
    <div className="flex items-center gap-2">
      <ApproveTimesheetDialog id={id}>
        <Button size="sm" disabled={disabled}>
          <Check className="mr-2 h-4 w-4" />
          Approve
        </Button>
      </ApproveTimesheetDialog>

      <RejectTimesheetDialog id={id}>
        <Button size="sm" variant="destructive" disabled={disabled}>
          <X className="mr-2 h-4 w-4" />
          Reject
        </Button>
      </RejectTimesheetDialog>
    </div>
  );
}
