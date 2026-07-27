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

import { useApproveTimesheet } from "../hooks/use-approve-timesheet";
import { useCurrentUser } from "@/features/users/hooks/use-current-user";

interface Props {
  id: string;
  children: React.ReactNode;
}

export function ApproveTimesheetDialog({ id, children }: Props) {
  const [open, setOpen] = useState(false);

  const mutation = useApproveTimesheet();

  const currentUser = useCurrentUser();

  async function onApprove() {
    if (!currentUser?.id) return;

    await mutation.mutateAsync({
      id,
      approvedById: currentUser.id,
    });

    setOpen(false);
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Approve Timesheet?</AlertDialogTitle>

          <AlertDialogDescription>
            This action will approve and lock the selected timesheet.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={mutation.isPending}>
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            onClick={onApprove}
            disabled={mutation.isPending || !currentUser}
          >
            Approve
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
