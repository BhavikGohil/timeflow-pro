"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import { useBulkDeleteClients } from "../hooks/useBulkDeleteClients";

interface Props {
  ids: string[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function BulkDeleteClientsDialog({
  ids,
  open,
  onOpenChange,
}: Props) {
  const mutation = useBulkDeleteClients();

  async function handleDelete() {
    await mutation.mutateAsync({
      ids,
    });

    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Delete Clients</DialogTitle>

          <DialogDescription>
            Delete {ids.length} selected clients?
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>

          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "Deleting..." : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
