"use client";

import { Button } from "@/components/ui/button";

import { useStartTimer } from "../hooks/use-start-timer";
import { useStopTimer } from "../hooks/use-stop-timer";

interface Props {
  taskId: string;
  activeTimerId?: string | null;
}

export function TimerControls({ taskId, activeTimerId }: Props) {
  const startMutation = useStartTimer();

  const stopMutation = useStopTimer();

  if (activeTimerId) {
    return (
      <Button
        variant="destructive"
        onClick={() =>
          stopMutation.mutate({
            id: activeTimerId,
          })
        }
        disabled={stopMutation.isPending}
      >
        Stop Timer
      </Button>
    );
  }

  return (
    <Button
      onClick={() =>
        startMutation.mutate({
          taskId,
        })
      }
      disabled={startMutation.isPending}
    >
      Start Timer
    </Button>
  );
}
