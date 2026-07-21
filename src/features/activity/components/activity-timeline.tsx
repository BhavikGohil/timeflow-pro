"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";

import { useTaskActivity } from "../hooks/use-task-activity";
import { ActivityItem } from "./activity-item";

interface Props {
  taskId: string;
}

export function ActivityTimeline({ taskId }: Props) {
  const { data, isLoading } = useTaskActivity(taskId);

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className="h-20 rounded-lg" />
        ))}
      </div>
    );
  }

  if (!data?.length) {
    return (
      <div className="flex h-40 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
        No activity yet.
      </div>
    );
  }

  return (
    <ScrollArea className="h-[550px] pr-4">
      <div className="relative">
        {data.map((activity, index) => (
          <div key={activity.id} className="relative pl-10">
            {index !== data.length - 1 && (
              <div className="absolute left-4 top-8 bottom-0 w-px bg-border" />
            )}

            <ActivityItem activity={activity} />
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
