"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import type { Task } from "../types/task.type";

import { TaskOverviewTab } from "./task-overview-tab";
import { TaskCommentsTab } from "./task-comments-tab";
import { TaskAttachmentsTab } from "./task-attachments-tab";
import { TaskActivityTab } from "./task-activity-tab";
import { TaskTimeTab } from "./task-time-tab";
import { useCurrentUser } from "@/features/users/hooks/use-current-user";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task: Task | null;
}

export function TaskDetailsDialog({ open, onOpenChange, task }: Props) {
  const currentUser = useCurrentUser();
  if (!task) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl h-[85vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle>{task.name}</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="overview" className="flex h-full flex-col">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>

            <TabsTrigger value="comments">Comments</TabsTrigger>

            <TabsTrigger value="attachments">Attachments</TabsTrigger>

            <TabsTrigger value="activity">Activity</TabsTrigger>

            <TabsTrigger value="time">Time Tracking</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            <TaskOverviewTab
              projectId={task.project?.id ?? ""}
              taskId={task.id}
              userId={currentUser.id ?? ""}
            />
          </TabsContent>

          <TabsContent value="comments">
            <TaskCommentsTab taskId={task.id} />
          </TabsContent>

          <TabsContent value="attachments">
            <TaskAttachmentsTab taskId={task.id} />
          </TabsContent>

          <TabsContent value="activity">
            <TaskActivityTab taskId={task.id} />
          </TabsContent>

          <TabsContent value="time">
            <TaskTimeTab task={task} />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
