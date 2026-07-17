"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

import { useTasks } from "@/features/tasks/hooks/use-tasks";
import { useMembers } from "@/features/projects/members/hooks/use-members";

import TaskTable from "@/features/tasks/components/task-table";
import CreateTaskDialog from "@/features/tasks/components/create-task-dialog";

import { ProjectBoard } from "@/features/projects/board/components/project-board";

interface Props {
  projectId: string;
}

type ViewMode = "board" | "table";

export default function TasksTab({ projectId }: Props) {
  const [open, setOpen] = useState(false);

  const [viewMode, setViewMode] = useState<ViewMode>("board");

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
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <Button
            variant={viewMode === "board" ? "default" : "outline"}
            onClick={() => setViewMode("board")}
          >
            Board
          </Button>

          <Button
            variant={viewMode === "table" ? "default" : "outline"}
            onClick={() => setViewMode("table")}
          >
            Table
          </Button>
        </div>

        <Button onClick={() => setOpen(true)}>Create Task</Button>
      </div>

      {viewMode === "board" ? (
        <ProjectBoard projectId={projectId} />
      ) : (
        <TaskTable projectId={projectId} tasks={tasks} users={users} />
      )}

      <CreateTaskDialog
        open={open}
        onOpenChange={setOpen}
        projectId={projectId}
        users={users}
      />
    </div>
  );
}
