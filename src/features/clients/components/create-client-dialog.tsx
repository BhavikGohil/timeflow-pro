"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import ClientForm from "./client-form";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CreateClientDialog({
  open,
  onOpenChange,
}: Props) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            Create Client
          </DialogTitle>

          <DialogDescription>
            Add a new client.
          </DialogDescription>
        </DialogHeader>

        <ClientForm
          onSuccess={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}