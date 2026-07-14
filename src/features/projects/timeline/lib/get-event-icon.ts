import { Flag, FolderKanban, ListTodo } from "lucide-react";

import type { TimelineEventType } from "../types/timeline.type";

export function getEventIcon(type: TimelineEventType) {
  switch (type) {
    case "PROJECT":
      return FolderKanban;

    case "MILESTONE":
      return Flag;

    case "TASK":
      return ListTodo;

    default:
      return ListTodo;
  }
}
