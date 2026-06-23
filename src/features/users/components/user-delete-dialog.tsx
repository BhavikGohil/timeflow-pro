"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { useDeleteUser } from "../hooks/use-delete-user";

interface Props {
  id?: string;

  open: boolean;

  onOpenChange: (
    open: boolean,
  ) => void;
}

export default function UserDeleteDialog({
  id,
  open,
  onOpenChange,
}: Props) {
  const mutation =
    useDeleteUser();

  const handleDelete =
    async () => {
      if (!id) return;

      await mutation.mutateAsync(id);

      onOpenChange(false);
    };

  return (
    <AlertDialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Delete User?
          </AlertDialogTitle>
        </AlertDialogHeader>

        <p>
          This action cannot be
          undone.
        </p>

        <AlertDialogFooter>
          <AlertDialogCancel>
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            onClick={handleDelete}
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}