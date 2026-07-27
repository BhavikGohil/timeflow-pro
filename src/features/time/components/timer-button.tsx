"use client";

import { Button } from "@/components/ui/button";

interface Props {
  running: boolean;
  paused: boolean;

  onStart(): void;
  onPause(): void;
  onResume(): void;
  onStop(): void;
}

export function TimerButton({
  running,
  paused,
  onStart,
  onPause,
  onResume,
  onStop,
}: Props) {
  if (!running && !paused) {
    return <Button onClick={onStart}>▶ Start</Button>;
  }

  if (running) {
    return (
      <div className="flex gap-2">
        <Button variant="secondary" onClick={onPause}>
          ⏸ Pause
        </Button>

        <Button variant="destructive" onClick={onStop}>
          ■ Stop
        </Button>
      </div>
    );
  }

  return (
    <div className="flex gap-2">
      <Button onClick={onResume}>▶ Resume</Button>

      <Button variant="destructive" onClick={onStop}>
        ■ Stop
      </Button>
    </div>
  );
}
