"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

import CreateTaskDialog from "./create-task-dialog";
import TaskTable from "./task-table";
import { useProjectTasks } from "../hooks/use-project-tasks";

interface UserOption {
  id: string;
  firstName: string;
  lastName: string;
}

interface Props {
  projectId: string;
  users: UserOption[];
}

export default function TasksTab({ projectId, users }: Props) {
  const [open, setOpen] = useState(false);

  const { data, isLoading, isError } = useProjectTasks(projectId);

  if (isLoading) {
    return <p>Loading tasks...</p>;
  }

  if (isError) {
    return <p className="text-red-500">Failed to load tasks.</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Tasks</h2>

          <p className="text-sm text-muted-foreground">
            Manage project tasks and assignments.
          </p>
        </div>

        <Button onClick={() => setOpen(true)}>New Task</Button>
      </div>

      <TaskTable projectId={projectId} users={users} tasks={data ?? []} />

      <CreateTaskDialog
        open={open}
        onOpenChange={setOpen}
        projectId={projectId}
        users={users}
      />
    </div>
  );
}
