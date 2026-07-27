"use client";

import { Loader2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { useTask } from "@/features/tasks/hooks/use-task";
import TaskCommentsCard from "@/features/task-comments/components/task-comments-card";
import TaskAttachments from "./task-attachments";
import { TaskActivitySection } from "@/features/task-activities/components/task-activity-section";
import { TaskTimer } from "./task-timer";

interface Props {
  projectId: string;
  taskId: string;
  userId: string;
}

export default function TaskOverview({ projectId, taskId, userId }: Props) {
  const { data: task, isLoading } = useTask({
    projectId,
    taskId,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  if (!task) {
    return <p className="text-muted-foreground">Task not found.</p>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{task.name}</CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="flex gap-3">
            <Badge>{task.status}</Badge>

            <Badge variant="secondary">{task.priority}</Badge>
          </div>

          <div>
            <h3 className="mb-2 font-medium">Description</h3>

            <p className="whitespace-pre-wrap text-muted-foreground">
              {task.description || "-"}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
            <div>
              <p className="text-sm text-muted-foreground">Assigned To</p>

              <p>
                {task.assignedTo
                  ? `${task.assignedTo.firstName} ${task.assignedTo.lastName}`
                  : "-"}
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Progress</p>

              <p>{task.progress}%</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Estimated Hours</p>

              <p>{task.estimatedHours ?? "-"}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Actual Hours</p>

              <p>{task.actualHours ?? "-"}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Start Date</p>

              <p>
                {task.startDate
                  ? new Date(task.startDate).toLocaleDateString()
                  : "-"}
              </p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Due Date</p>

              <p>
                {task.dueDate
                  ? new Date(task.dueDate).toLocaleDateString()
                  : "-"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Time Tracking</CardTitle>
        </CardHeader>

        <CardContent>
          <TaskTimer projectId={projectId} taskId={taskId} userId={userId} />
        </CardContent>
      </Card>
      <TaskAttachments taskId={taskId} />

      <TaskCommentsCard taskId={taskId} />

      <TaskActivitySection projectId={projectId} taskId={taskId} />
    </div>
  );
}
