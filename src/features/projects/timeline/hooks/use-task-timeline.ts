"use client";

import { useMemo, useState } from "react";

import type { TaskTimelineItem } from "../types/task-timeline.type";

export function useTaskTimeline(tasks: TaskTimelineItem[]) {
  const [search, setSearch] = useState("");

  const filteredTasks = useMemo(() => {
    if (!search.trim()) {
      return tasks;
    }

    const query = search.toLowerCase();

    return tasks.filter(
      (task) =>
        task.name.toLowerCase().includes(query) ||
        task.projectName.toLowerCase().includes(query),
    );
  }, [tasks, search]);

  return {
    search,
    setSearch,
    filteredTasks,
  };
}
