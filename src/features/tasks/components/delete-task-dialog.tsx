"use client";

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

import { useDeleteTask } from "../hooks/use-delete-task";

interface Props {
  projectId: string;
  taskId?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function DeleteTaskDialog({
  projectId,
  taskId,
  open,
  onOpenChange,
}: Props) {
  const mutation = useDeleteTask({
    projectId,
  });

  async function handleDelete() {
    if (!taskId) return;

    await mutation.mutateAsync(taskId);

    onOpenChange(false);
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Task</AlertDialogTitle>

          <AlertDialogDescription>
            This action cannot be undone. This task will be permanently deleted.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>

          <AlertDialogAction
            disabled={mutation.isPending}
            onClick={handleDelete}
          >
            {mutation.isPending ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
