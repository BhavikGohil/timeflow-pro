"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import type { TaskChecklist } from "../types/task-checklist.type";

import TaskChecklistForm from "./task-checklist-form";

interface Props {
  taskId: string;
  items: TaskChecklist[];
}

export default function TaskChecklist({ taskId, items }: Props) {
  const completedCount = items.filter((item) => item.completed).length;

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Checklist ({completedCount}/{items.length})
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">
        <TaskChecklistForm taskId={taskId} />

        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No checklist items yet.
          </p>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-md border p-3"
              >
                <Checkbox checked={item.completed} disabled />

                <span
                  className={
                    item.completed ? "text-muted-foreground line-through" : ""
                  }
                >
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
