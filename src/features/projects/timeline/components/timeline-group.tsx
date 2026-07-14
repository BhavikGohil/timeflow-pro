import type { TimelineGroup } from "../lib/group-timeline-events";

import { TimelineEventItem } from "./timeline-event-item";

interface Props {
  group: TimelineGroup;
}

export function TimelineGroup({ group }: Props) {
  return (
    <section className="space-y-4">
      <h3 className="font-semibold">{group.date}</h3>

      <div className="space-y-3">
        {group.events.map((event) => (
          <TimelineEventItem key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}
