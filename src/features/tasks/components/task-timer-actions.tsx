"use client";

import { Button } from "@/components/ui/button";
import { useTimeActions } from "@/features/time/hooks/use-time-actions";

interface Props {
  timerId?: string;

  projectId: string;

  taskId: string;

  userId: string;

  running: boolean;

  paused: boolean;
}

export function TaskTimerActions({
  timerId,
  projectId,
  taskId,
  userId,
  running,
  paused,
}: Props) {
  const { start, pause, resume, stop } = useTimeActions();

  if (!running && !paused) {
    return (
      <Button
        onClick={() =>
          start.mutate({
            projectId,
            taskId,
            userId,
          })
        }
      >
        ▶ Start
      </Button>
    );
  }

  if (running) {
    return (
      <div className="flex gap-2">
        <Button
          variant="secondary"
          onClick={() =>
            timerId &&
            pause.mutate({
              id: timerId,
              userId,
            })
          }
        >
          ⏸ Pause
        </Button>

        <Button
          variant="destructive"
          onClick={() =>
            timerId &&
            stop.mutate({
              id: timerId,
              userId,
            })
          }
        >
          ■ Stop
        </Button>
      </div>
    );
  }

  return (
    <div className="flex gap-2">
      <Button
        onClick={() =>
          timerId &&
          resume.mutate({
            id: timerId,
            userId,
          })
        }
      >
        ▶ Resume
      </Button>

      <Button
        variant="destructive"
        onClick={() =>
          timerId &&
          stop.mutate({
            id: timerId,
            userId,
          })
        }
      >
        ■ Stop
      </Button>
    </div>
  );
}
