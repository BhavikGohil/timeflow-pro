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

import { useUnlockTimesheet } from "../hooks/use-unlock-timesheet";

interface Props {
  id: string;
  children: React.ReactNode;
}

export function UnlockTimesheetDialog({ id, children }: Props) {
  const [open, setOpen] = useState(false);

  const mutation = useUnlockTimesheet();

  async function onUnlock() {
    await mutation.mutateAsync({ id });

    setOpen(false);
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Unlock Timesheet?</AlertDialogTitle>

          <AlertDialogDescription>
            The employee will be able to edit this timesheet again.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>

          <AlertDialogAction onClick={onUnlock} disabled={mutation.isPending}>
            Unlock
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
