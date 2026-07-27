"use client";

import { Badge } from "@/components/ui/badge";

import type { Task } from "../types/task.type";

interface Props {
  task: Task;
}

export function TaskDetailsHeader({ task }: Props) {
  return (
    <div className="space-y-2 border-b pb-4">
      <h2 className="text-2xl font-bold">{task.name}</h2>

      <div className="flex gap-2">
        <Badge>{task.status}</Badge>

        <Badge variant="secondary">{task.priority}</Badge>
      </div>
    </div>
  );
}
