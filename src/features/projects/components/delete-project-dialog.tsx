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

import { useArchiveProject } from "../hooks/use-archive-project";

interface Props {
  projectId: string;

  projectName: string;

  open: boolean;

  onOpenChange: (open: boolean) => void;
}

export default function DeleteProjectDialog({
  projectId,
  projectName,
  open,
  onOpenChange,
}: Props) {
  const mutation = useArchiveProject();

  async function handleDelete() {
    await mutation.mutateAsync(projectId);

    onOpenChange(false);
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Archive Project</AlertDialogTitle>

          <AlertDialogDescription>
            Are you sure you want to archive <strong>{projectName}</strong>?
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>

          <AlertDialogAction onClick={handleDelete}>
            {mutation.isPending ? "Archiving..." : "Archive"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
