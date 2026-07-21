"use client";

import { formatDistanceToNow } from "date-fns";

interface Props {
  date: Date | string;
}

export function ActivityDate({ date }: Props) {
  return (
    <time
      dateTime={new Date(date).toISOString()}
      className="text-xs text-muted-foreground whitespace-nowrap"
    >
      {formatDistanceToNow(new Date(date), {
        addSuffix: true,
      })}
    </time>
  );
}
