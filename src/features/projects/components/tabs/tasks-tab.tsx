"use client";

import { Button } from "@/components/ui/button";

import { useTasks } from "@/features/tasks/hooks/use-tasks";
import { useMembers } from "@/features/projects/members/hooks/use-members";

import TaskTable from "@/features/tasks/components/task-table";
import CreateTaskDialog from "@/features/tasks/components/create-task-dialog";

import { useState } from "react";

interface Props {
  projectId: string;
}

export default function TasksTab({ projectId }: Props) {
  const [open, setOpen] = useState(false);

  const { data: tasks = [], isLoading: tasksLoading } = useTasks(projectId);

  const { data: membersResponse, isLoading: membersLoading } =
    useMembers(projectId);

  const users =
    membersResponse?.items.map((member) => ({
      id: member.user.id,
      firstName: member.user.firstName,
      lastName: member.user.lastName,
    })) ?? [];

  if (tasksLoading || membersLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => setOpen(true)}>Create Task</Button>
      </div>

      <TaskTable projectId={projectId} tasks={tasks} users={users} />

      <CreateTaskDialog
        open={open}
        onOpenChange={setOpen}
        projectId={projectId}
        users={users}
      />
    </div>
  );
}
