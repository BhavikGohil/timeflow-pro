"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import { useDeleteDepartment } from "../hooks/useDeleteDepartment";

interface Props {
  id?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function DepartmentDeleteDialog({
  id,
  open,
  onOpenChange,
}: Props) {
  const deleteMutation = useDeleteDepartment();

  const handleDelete = async () => {
    if (!id) return;

    await deleteMutation.mutateAsync(id);

    onOpenChange(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            Delete Department
          </DialogTitle>

          <DialogDescription>
            Are you sure you want to delete this department?
            <br />
            This action performs a soft delete and can be restored later if
            needed.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>

          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
          >
            {deleteMutation.isPending
              ? "Deleting..."
              : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}