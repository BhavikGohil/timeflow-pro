"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { ApprovalHistoryCard } from "./approval-history-card";
import { useTimesheetApprovalHistory } from "../hooks/use-timesheet-approval-history";

interface Props {
  id: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ApprovalHistoryDialog({ id, open, onOpenChange }: Props) {
  const history = useTimesheetApprovalHistory({
    id,
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Approval History</DialogTitle>
        </DialogHeader>

        {history.isPending && (
          <p className="text-sm text-muted-foreground">Loading...</p>
        )}

        {history.isError && (
          <p className="text-sm text-destructive">
            Failed to load approval history.
          </p>
        )}

        {history.data && (
          <ApprovalHistoryCard
            approvedAt={history.data.approvedAt}
            approvedBy={history.data.approvedBy ? `${history.data.approvedBy.firstName} ${history.data.approvedBy.lastName}` : null}
            rejectedAt={history.data.rejectedAt}
            rejectionReason={history.data.rejectionReason}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
