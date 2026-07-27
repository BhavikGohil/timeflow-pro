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
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Textarea } from "@/components/ui/textarea";

import { useRejectTimesheet } from "../hooks/use-reject-timesheet";

interface Props {
  id: string;
  children: React.ReactNode;
}

export function RejectTimesheetDialog({ id, children }: Props) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");

  const mutation = useRejectTimesheet();

  async function onReject() {
    await mutation.mutateAsync({
      id,
      reason,
    });

    setOpen(false);
    setReason("");
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Reject Timesheet</AlertDialogTitle>

          <AlertDialogDescription>
            Provide an optional reason for rejection.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <Textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Reason..."
        />

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>

          <AlertDialogAction disabled={mutation.isPending} onClick={onReject}>
            Reject
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
