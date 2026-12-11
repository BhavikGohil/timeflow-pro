"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { EditTimeEntryForm } from "./edit-time-entry-form";
import { TimeEntry } from "../types/time-entry";

interface Props {
  open: boolean;
  entry: TimeEntry;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function EditTimeEntryDialog({ open, entry, onOpenChange }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Time Entry</DialogTitle>
        </DialogHeader>

        <EditTimeEntryForm
          id={entry.id}
          entry={entry}
          defaultValues={{
            description: entry.description ?? "",
            billable: entry.billable,
            hourlyRate: entry.hourlyRate ?? undefined,
          }}
          onSuccess={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}
