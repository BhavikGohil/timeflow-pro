"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { ClipboardList } from "lucide-react";

import { useTaskStatusBreakdown } from "../hooks/use-task-status-breakdown";

import { TaskStatusCard } from "./task-status-card";

export function TaskStatusBreakdown() {
  const { data, isLoading } = useTaskStatusBreakdown();

  if (isLoading || !data) {
    return (
      <div className="space-y-4">
        <div className="h-10 w-48 animate-pulse rounded bg-muted" />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="h-28 animate-pulse rounded-lg bg-muted"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-2">
        <ClipboardList className="size-5" />

        <CardTitle>Task Status Breakdown</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <TaskStatusCard title="Total Tasks" value={data.totalTasks} />

          <TaskStatusCard title="Todo" value={data.todo} />

          <TaskStatusCard title="In Progress" value={data.inProgress} />

          <TaskStatusCard title="In Review" value={data.inReview} />

          <TaskStatusCard title="Blocked" value={data.blocked} />

          <TaskStatusCard title="Completed" value={data.completed} />

          <TaskStatusCard title="Cancelled" value={data.cancelled} />

          <TaskStatusCard title="Overdue" value={data.overdue} />
        </div>
      </CardContent>
    </Card>
  );
}
