import { format } from "date-fns";

export function formatTimelineDate(date: string | Date) {
  return format(new Date(date), "MMM d, yyyy");
}

export function formatTimelineDateTime(date: string | Date) {
  return format(new Date(date), "MMM d, yyyy • h:mm a");
}
