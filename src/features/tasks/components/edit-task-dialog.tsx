"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { Task } from "../types/task.type";

import TaskForm from "./task-form";

interface UserOption {
  id: string;
  firstName: string;
  lastName: string;
}

interface Props {
  projectId: string;

  task: Task | null;

  users: UserOption[];

  open: boolean;

  onOpenChange: (open: boolean) => void;
}

export default function EditTaskDialog({
  projectId,
  task,
  users,
  open,
  onOpenChange,
}: Props) {
  if (!task) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit Task</DialogTitle>
        </DialogHeader>

        <TaskForm
          projectId={projectId}
          taskId={task.id}
          users={users}
          defaultValues={{
            name: task.name,
            description: task.description ?? "",
            assignedToId: task.assignedToId ?? "",
            status: task.status,
            priority: task.priority,
            estimatedHours: task.estimatedHours ?? undefined,
            actualHours: task.actualHours ?? undefined,
            progress: task.progress,
          }}
          onSuccess={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}