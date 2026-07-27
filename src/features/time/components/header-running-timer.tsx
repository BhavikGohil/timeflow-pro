"use client";

import { RunningTimer } from "./running-timer";

interface Props {
  userId: string;
}

export function HeaderRunningTimer({ userId }: Props) {
  return (
    <div className="w-[260px]">
      <RunningTimer userId={userId} />
    </div>
  );
}
