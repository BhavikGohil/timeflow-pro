import type { TimelineEvent } from "../types/timeline.type";

export function isOverdue(event: TimelineEvent): boolean {
  if (!event.dueDate) {
    return false;
  }

  if (event.status === "COMPLETED") {
    return false;
  }

  return new Date(event.dueDate) < new Date();
}
