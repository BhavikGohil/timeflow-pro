"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import type { BoardTask } from "../types/project-board";

import { TaskActivityTab } from "./task-activity-tab";
import { TaskComments } from "./task-comments";
import { TaskAttachments } from "./task-attachments";

interface TaskDetailTabsProps {
  task: BoardTask;
  projectId: string;
}

export function TaskDetailTabs({
  task,
  projectId,
}: TaskDetailTabsProps) {
  return (
    <Tabs defaultValue="activity" className="space-y-4">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="activity">
          Activity
        </TabsTrigger>

        <TabsTrigger value="comments">
          Comments
        </TabsTrigger>

        <TabsTrigger value="attachments">
          Attachments
        </TabsTrigger>
      </TabsList>

      <TabsContent value="activity">
        <TaskActivityTab
          task={task}
          projectId={projectId}
        />
      </TabsContent>

      <TabsContent value="comments">
        <TaskComments task={task} />
      </TabsContent>

      <TabsContent value="attachments">
        <TaskAttachments task={task} />
      </TabsContent>
    </Tabs>
  );
}