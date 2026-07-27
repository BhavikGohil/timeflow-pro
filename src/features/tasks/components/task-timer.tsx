"use client";

import { useRunningTimer } from "@/features/time/hooks/use-running-timer";
import { TaskTimerDisplay } from "./task-timer-display";
import { TaskTimerActions } from "./task-timer-actions";
import { TaskRunningBadge } from "./task-running-badge";

interface Props {
  taskId: string;
  projectId: string;
  userId: string;
}

export function TaskTimer({ taskId, projectId, userId }: Props) {
  const { data } = useRunningTimer(userId);

  const running = data?.task?.id === taskId && data.status === "RUNNING";

  const paused = data?.task?.id === taskId && data.status === "PAUSED";

  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border p-3">
      <div>
        <TaskRunningBadge running={running} />

        <TaskTimerDisplay seconds={data?.durationSeconds ?? 0} />
      </div>

      <TaskTimerActions
        timerId={data?.id}
        projectId={projectId}
        taskId={taskId}
        userId={userId}
        running={running}
        paused={paused}
      />
    </div>
  );
}
