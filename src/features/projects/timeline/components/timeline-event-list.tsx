"use client";

import type { TimelineEvent } from "../types/timeline.type";

import { TimelineEventCard } from "./timeline-event-card";

interface Props {
  events: TimelineEvent[];
}

export function TimelineEventList({ events }: Props) {
  return (
    <div className="space-y-4">
      {events.map((event) => (
        <TimelineEventCard key={event.id} event={event} />
      ))}
    </div>
  );
}
