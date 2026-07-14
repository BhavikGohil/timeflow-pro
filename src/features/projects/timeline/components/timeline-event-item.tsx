import { formatDistanceToNow } from "date-fns";
import { formatTimelineDate } from "../lib/format-timeline-date";
import type { TimelineEvent } from "../types/timeline.type";

interface TimelineEventItemProps {
  event: TimelineEvent;
}

export function TimelineEventItem({ event }: TimelineEventItemProps) {
  return (
    <div className="rounded-lg border p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-medium">{event.title}</h3>

        <span className="text-xs text-muted-foreground">{event.status}</span>
      </div>

      {event.description && (
        <p className="mt-2 text-sm text-muted-foreground">
          {event.description}
        </p>
      )}

      <div className="mt-3 text-xs text-muted-foreground">
        <span className="mr-2">
          {formatDistanceToNow(new Date(event.startDate), {
            addSuffix: true,
          })}
        </span>
        <span>{formatTimelineDate(event.startDate)}</span>
      </div>
    </div>
  );
}
