"use client";

import { useState } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { Textarea } from "@/components/ui/textarea";

import { useBulkRejectTimesheets } from "../hooks/use-bulk-reject-timesheets";

interface Props {
  ids: string[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BulkRejectDialog({ ids, open, onOpenChange }: Props) {
  const [reason, setReason] = useState("");

  const mutation = useBulkRejectTimesheets();

  async function handleReject() {
    await mutation.mutateAsync({
      ids,
      reason,
    });

    setReason("");
    onOpenChange(false);
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Reject Selected Timesheets</AlertDialogTitle>

          <AlertDialogDescription>
            All selected pending timesheets will be rejected.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <Textarea
          value={reason}
          placeholder="Enter rejection reason..."
          onChange={(e) => setReason(e.target.value)}
        />

        <AlertDialogFooter>
          <AlertDialogCancel disabled={mutation.isPending}>
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            disabled={mutation.isPending || reason.trim().length === 0}
            onClick={handleReject}
          >
            Reject
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
