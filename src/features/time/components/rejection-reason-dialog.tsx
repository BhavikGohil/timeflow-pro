"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;

  reason: string | null;
}

export function RejectionReasonDialog({ open, onOpenChange, reason }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Rejection Reason</DialogTitle>
        </DialogHeader>

        <div className="rounded-md border bg-muted p-4 whitespace-pre-wrap">
          {reason || "No reason provided."}
        </div>
      </DialogContent>
    </Dialog>
  );
}
