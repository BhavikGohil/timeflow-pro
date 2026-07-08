"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import TaskForm from "./task-form";

interface UserOption {
  id: string;
  firstName: string;
  lastName: string;
}

interface Props {
  projectId: string;

  users: UserOption[];

  open: boolean;

  onOpenChange: (open: boolean) => void;
}

export default function CreateTaskDialog({
  projectId,
  users,
  open,
  onOpenChange,
}: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create Task</DialogTitle>
        </DialogHeader>

        <TaskForm
          projectId={projectId}
          users={users}
          onSuccess={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}